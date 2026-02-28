/**
 * Gemini API client
 * Supports text chat + function calling
 */

import { GoogleGenAI, FunctionDeclaration, Part } from "@google/genai";
import { getModelConfig } from '../config/model.config';
import { logTokenUsage, UsageMetadata } from '../utils/token.logger';
import { AttachedImage } from '@/types';

export interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export interface FunctionCallData {
  name: string;
  args: Record<string, unknown>;
}

export interface GeminiChatResponse {
  text: string;
  functionCalls?: FunctionCallData[];
  usage?: UsageMetadata;
}

// Handler callback type for function calls
export type FunctionCallHandler = (
  name: string,
  args: Record<string, unknown>
) => Promise<Record<string, unknown>>;

export class GeminiClient {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  /**
   * Chat with function calling support
   * Handles the function call loop automatically
   */
  async chatWithTools(
    systemPrompt: string,
    history: ChatHistoryItem[],
    userMessage: string,
    tools: FunctionDeclaration[],
    onFunctionCall: FunctionCallHandler,
    images?: AttachedImage[],
  ): Promise<GeminiChatResponse> {
    const config = getModelConfig();

    const chatConfig: Record<string, unknown> = {
      systemInstruction: systemPrompt,
      temperature: config.temperature,
      tools: [{ functionDeclarations: tools }],
    };

    if (config.thinkingBudget === 0) {
      chatConfig.thinkingConfig = { thinkingBudget: 0 };
    } else if (config.thinkingBudget > 0) {
      chatConfig.thinkingConfig = { thinkingBudget: config.thinkingBudget };
    }

    const chat = this.ai.chats.create({
      model: config.model,
      config: chatConfig,
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    // Build message parts
    const messageParts: Part[] = [];
    if (userMessage) messageParts.push({ text: userMessage });
    if (images && images.length > 0) {
      for (const img of images) {
        messageParts.push({
          inlineData: { mimeType: img.mimeType, data: img.base64 },
        });
      }
    }

    let response = await chat.sendMessage({
      message: messageParts.length === 1 && !images?.length
        ? userMessage
        : messageParts,
    });

    // Track function calls and text
    const allFunctionCalls: FunctionCallData[] = [];
    let finalText = response.text || '';
    let totalPrompt = 0;
    let totalOutput = 0;
    let totalTokens = 0;

    if (response.usageMetadata) {
      logTokenUsage(response.usageMetadata);
      totalPrompt += response.usageMetadata.promptTokenCount || 0;
      totalOutput += response.usageMetadata.candidatesTokenCount || 0;
      totalTokens += response.usageMetadata.totalTokenCount || 0;
    }

    // Function calling loop (max 5 iterations)
    let iterations = 0;
    while (response.functionCalls && response.functionCalls.length > 0 && iterations < 5) {
      iterations++;

      // Process all function calls in this response
      const functionResponses: Part[] = [];
      for (const fc of response.functionCalls) {
        const name = fc.name || '';
        const args = (fc.args || {}) as Record<string, unknown>;

        console.log(`Function call: ${name}`, JSON.stringify(args).slice(0, 200));
        allFunctionCalls.push({ name, args });

        const result = await onFunctionCall(name, args);
        functionResponses.push({
          functionResponse: { name, response: result },
        } as Part);
      }

      // Send function responses back
      response = await chat.sendMessage({
        message: functionResponses.length === 1
          ? functionResponses[0]
          : functionResponses,
      });

      // Update text (use latest non-empty text)
      if (response.text) {
        finalText = response.text;
      }

      if (response.usageMetadata) {
        logTokenUsage(response.usageMetadata);
        totalPrompt += response.usageMetadata.promptTokenCount || 0;
        totalOutput += response.usageMetadata.candidatesTokenCount || 0;
        totalTokens += response.usageMetadata.totalTokenCount || 0;
      }
    }

    return {
      text: finalText,
      functionCalls: allFunctionCalls.length > 0 ? allFunctionCalls : undefined,
      usage: totalTokens > 0 ? {
        promptTokenCount: totalPrompt,
        candidatesTokenCount: totalOutput,
        totalTokenCount: totalTokens,
      } : undefined,
    };
  }

  /**
   * Simple text chat (no function calling) - kept for backward compatibility
   */
  async chat(
    systemPrompt: string,
    history: ChatHistoryItem[],
    userMessage: string,
    images?: AttachedImage[]
  ): Promise<GeminiChatResponse> {
    const config = getModelConfig();

    const chatConfig: Record<string, unknown> = {
      systemInstruction: systemPrompt,
      temperature: config.temperature,
    };

    if (config.thinkingBudget === 0) {
      chatConfig.thinkingConfig = { thinkingBudget: 0 };
    } else if (config.thinkingBudget > 0) {
      chatConfig.thinkingConfig = { thinkingBudget: config.thinkingBudget };
    }

    const chat = this.ai.chats.create({
      model: config.model,
      config: chatConfig,
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const messageParts: Part[] = [];
    if (userMessage) {
      messageParts.push({ text: userMessage });
    }
    if (images && images.length > 0) {
      for (const img of images) {
        messageParts.push({
          inlineData: { mimeType: img.mimeType, data: img.base64 },
        });
      }
    }

    const result = await chat.sendMessage({
      message: messageParts.length === 1 && !images?.length
        ? userMessage
        : messageParts
    });

    if (result.usageMetadata) {
      logTokenUsage(result.usageMetadata);
    }

    return {
      text: result.text || '',
      usage: result.usageMetadata ? {
        promptTokenCount: result.usageMetadata.promptTokenCount || 0,
        candidatesTokenCount: result.usageMetadata.candidatesTokenCount || 0,
        totalTokenCount: result.usageMetadata.totalTokenCount || 0,
        cachedContentTokenCount: result.usageMetadata.cachedContentTokenCount || 0,
      } : undefined,
    };
  }

  /**
   * Simple generation (used by Judge)
   */
  async generate(prompt: string, options?: { temperature?: number }): Promise<GeminiChatResponse> {
    const config = getModelConfig();

    const result = await this.ai.models.generateContent({
      model: config.model,
      contents: prompt,
      config: {
        temperature: options?.temperature ?? 0.1,
      },
    });

    if (result.usageMetadata) {
      logTokenUsage(result.usageMetadata);
    }

    return {
      text: result.text || '',
      usage: result.usageMetadata ? {
        promptTokenCount: result.usageMetadata.promptTokenCount || 0,
        candidatesTokenCount: result.usageMetadata.candidatesTokenCount || 0,
        totalTokenCount: result.usageMetadata.totalTokenCount || 0,
      } : undefined,
    };
  }
}

let clientInstance: GeminiClient | null = null;

export function getGeminiClient(): GeminiClient {
  if (!clientInstance) {
    clientInstance = new GeminiClient();
  }
  return clientInstance;
}
