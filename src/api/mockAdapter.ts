import { ApiAdapter, ApiError, ApiRequestOptions, ApiResponse } from './types';

export type MockHandler = (opts: ApiRequestOptions) => Promise<ApiResponse<any>> | ApiResponse<any>;

export interface MockAdapterOptions {
  handlers?: Record<string, MockHandler>;
  defaultDelayMs?: number;
}

function keyFor(method: string, path: string) {
  return `${method.toUpperCase()} ${path}`;
}

// Development mock adapter: returns configured mocked responses or 404-style errors.
export function createMockAdapter(opts?: MockAdapterOptions): ApiAdapter {
  const handlers = opts?.handlers || {};
  const delay = opts?.defaultDelayMs ?? 50;

  async function maybeDelay() {
    if (delay > 0) await new Promise((r) => setTimeout(r, delay));
  }

  return {
    async request<T = unknown>(req: ApiRequestOptions): Promise<ApiResponse<T>> {
      await maybeDelay();
      const k = keyFor(req.method, req.path);
      const handler = (handlers as any)[k];
      if (handler) {
        const out = await handler(req as ApiRequestOptions);
        return out as ApiResponse<T>;
      }

      // Default mock behavior: 404-like ApiError
      const err: ApiError = {
        status: 404,
        message: `No mock handler for ${k}`,
      };
      throw err;
    },
  };
}

// Helper to build simple JSON response handlers
export function jsonResponse<T>(status: number, data: T): MockHandler {
  return (opts: ApiRequestOptions) => ({ status, data, headers: { 'content-type': 'application/json' } });
}

// Helper to throw ApiError from mock
export function errorResponse(status: number, message: string, details?: any): MockHandler {
  return async () => {
    const err: ApiError = { status, message, details };
    throw err;
  };
}
