/**
 * localStorage 기반 채팅 기록 서비스
 * Firebase 대신 브라우저 로컬 스토리지에 대화 저장
 */

const STORAGE_KEY = 'beautiel-chat-history';
const MAX_CONVERSATIONS = 20;

export interface LocalConversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

export interface LocalMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  images?: { previewUrl: string; mimeType: string }[];
  recommendations?: unknown[];
}

interface ChatHistoryData {
  conversations: LocalConversation[];
  messages: Record<string, LocalMessage[]>;  // conversationId → messages
}

function loadHistory(): ChatHistoryData {
  if (typeof window === 'undefined') return { conversations: [], messages: {} };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { conversations: [], messages: {} };
  } catch {
    return { conversations: [], messages: {} };
  }
}

function saveHistory(data: ChatHistoryData) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 용량 초과 시 오래된 대화 삭제 후 재시도
    const trimmed = trimHistory(data);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // 그래도 실패하면 포기
    }
  }
}

function trimHistory(data: ChatHistoryData): ChatHistoryData {
  // 오래된 대화 절반 삭제
  const half = Math.ceil(data.conversations.length / 2);
  const toRemove = data.conversations
    .sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime())
    .slice(0, half);

  const removeIds = new Set(toRemove.map(c => c.id));
  const messages = { ...data.messages };
  removeIds.forEach(id => delete messages[id]);

  return {
    conversations: data.conversations.filter(c => !removeIds.has(c.id)),
    messages,
  };
}

// 새 대화 생성
export function createConversation(title: string): string {
  const data = loadHistory();
  const id = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const now = new Date().toISOString();

  const conversation: LocalConversation = {
    id,
    title,
    createdAt: now,
    updatedAt: now,
    messageCount: 0,
  };

  data.conversations.unshift(conversation);
  data.messages[id] = [];

  // 최대 개수 초과 시 오래된 것 삭제
  if (data.conversations.length > MAX_CONVERSATIONS) {
    const removed = data.conversations.pop();
    if (removed) delete data.messages[removed.id];
  }

  saveHistory(data);
  return id;
}

// 대화 목록 조회
export function getConversations(): LocalConversation[] {
  const data = loadHistory();
  return data.conversations;
}

// 특정 대화의 메시지 조회
export function getMessages(conversationId: string): LocalMessage[] {
  const data = loadHistory();
  return data.messages[conversationId] || [];
}

// 메시지 추가
export function addMessage(conversationId: string, message: LocalMessage) {
  const data = loadHistory();
  if (!data.messages[conversationId]) {
    data.messages[conversationId] = [];
  }
  data.messages[conversationId].push(message);

  // 대화 메타데이터 업데이트
  const conv = data.conversations.find(c => c.id === conversationId);
  if (conv) {
    conv.updatedAt = new Date().toISOString();
    conv.messageCount = data.messages[conversationId].length;
    // 첫 메시지로 제목 업데이트
    if (conv.messageCount === 1 && message.role === 'user') {
      conv.title = message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '');
    }
  }

  saveHistory(data);
}

// 대화 삭제
export function deleteConversation(conversationId: string) {
  const data = loadHistory();
  data.conversations = data.conversations.filter(c => c.id !== conversationId);
  delete data.messages[conversationId];
  saveHistory(data);
}

// 전체 기록 삭제
export function clearAllHistory() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
