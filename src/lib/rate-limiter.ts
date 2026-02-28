/**
 * Rate Limiter Middleware
 * Simple in-memory rate limiting for API routes
 * Note: For production with multiple instances, use Redis or similar
 */

import { NextResponse } from 'next/server';

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

interface RateLimiterConfig {
  windowMs: number;      // Time window in milliseconds
  maxRequests: number;   // Max requests per window
  keyGenerator?: (identifier: string) => string;
}

// In-memory store (reset on server restart)
const rateLimitStore = new Map<string, RateLimitEntry>();

// Cleanup old entries periodically (every 5 minutes)
let cleanupInterval: ReturnType<typeof setInterval> | null = null;

function startCleanup() {
  if (cleanupInterval) return;

  cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetTime < now) {
        rateLimitStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);
}

// Start cleanup on module load
if (typeof window === 'undefined') {
  startCleanup();
}

/**
 * Default rate limiter configuration
 */
const defaultConfig: RateLimiterConfig = {
  windowMs: 60 * 1000,   // 1 minute
  maxRequests: 60,       // 60 requests per minute
};

/**
 * Check rate limit for a given identifier
 */
export function checkRateLimit(
  identifier: string,
  config: Partial<RateLimiterConfig> = {}
): { allowed: boolean; remaining: number; resetTime: number } {
  const { windowMs, maxRequests } = { ...defaultConfig, ...config };
  const now = Date.now();
  const key = config.keyGenerator ? config.keyGenerator(identifier) : identifier;

  let entry = rateLimitStore.get(key);

  // Create new entry or reset if window expired
  if (!entry || entry.resetTime < now) {
    entry = {
      count: 1,
      resetTime: now + windowMs,
    };
    rateLimitStore.set(key, entry);
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetTime: entry.resetTime,
    };
  }

  // Increment count
  entry.count++;
  rateLimitStore.set(key, entry);

  const allowed = entry.count <= maxRequests;
  const remaining = Math.max(0, maxRequests - entry.count);

  return { allowed, remaining, resetTime: entry.resetTime };
}

/**
 * Rate limit response helper
 */
export function rateLimitResponse(resetTime: number): NextResponse {
  const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);
  return NextResponse.json(
    {
      error: 'Too many requests',
      message: 'Rate limit exceeded. Please try again later.',
      retryAfter,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(retryAfter),
        'X-RateLimit-Reset': String(Math.ceil(resetTime / 1000)),
      },
    }
  );
}

/**
 * Get client identifier from request
 */
export function getClientIdentifier(request: Request): string {
  // Try to get real IP from various headers
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const ip = forwardedFor.split(',')[0].trim();
    if (ip) return ip;
  }

  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp;

  // Fallback to a hash of user agent (less reliable)
  const userAgent = request.headers.get('user-agent') || 'unknown';
  return `ua-${hashString(userAgent)}`;
}

/**
 * Simple string hash function
 */
function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

/**
 * Rate limit configurations for different endpoints
 */
export const rateLimitConfigs = {
  // General API routes
  api: {
    windowMs: 60 * 1000,
    maxRequests: 60,
  },
  // Authentication endpoints (more restrictive)
  auth: {
    windowMs: 15 * 60 * 1000,  // 15 minutes
    maxRequests: 10,
  },
  // Write operations (sheets update, etc.)
  write: {
    windowMs: 60 * 1000,
    maxRequests: 30,
  },
  // AI chat endpoints
  chat: {
    windowMs: 60 * 1000,
    maxRequests: 20,
  },
} as const;

/**
 * Middleware helper for API routes
 */
export function withRateLimit(
  request: Request,
  configKey: keyof typeof rateLimitConfigs = 'api'
): { allowed: boolean; response?: NextResponse } {
  const identifier = getClientIdentifier(request);
  const config = rateLimitConfigs[configKey];

  const { allowed, resetTime } = checkRateLimit(
    `${configKey}:${identifier}`,
    config
  );

  if (!allowed) {
    return {
      allowed: false,
      response: rateLimitResponse(resetTime),
    };
  }

  return { allowed: true };
}
