import { ApiAdapter, ApiError, ApiRequestOptions, ApiResponse } from './types';

export interface ApiClientOptions {
  adapter: ApiAdapter;
  defaultHeaders?: Record<string, string>;
}

export class ApiClient {
  private adapter: ApiAdapter;
  private defaultHeaders: Record<string, string>;

  constructor(opts: ApiClientOptions) {
    this.adapter = opts.adapter;
    this.defaultHeaders = opts.defaultHeaders || {};
  }

  async request<T = unknown>(opts: ApiRequestOptions): Promise<ApiResponse<T>> {
    const merged = {
      ...opts,
      headers: {
        ...(opts.headers || {}),
        ...this.defaultHeaders,
      },
    };

    try {
      const res = await this.adapter.request<T>(merged);
      return res;
    } catch (err: any) {
      // Normalize adapter error shape to ApiError for callers
      if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
        throw err as ApiError;
      }
      // Unexpected error - wrap
      const wrapped: ApiError = {
        status: 0,
        message: err?.message || String(err) || 'Unknown error',
        details: err,
      };
      throw wrapped;
    }
  }

  get<T = unknown>(path: string, params?: Record<string, string | number | boolean>, headers?: Record<string, string>) {
    return this.request<T>({ method: 'GET', path, params, headers });
  }

  post<T = unknown>(path: string, body?: any, headers?: Record<string, string>) {
    return this.request<T>({ method: 'POST', path, body, headers });
  }

  put<T = unknown>(path: string, body?: any, headers?: Record<string, string>) {
    return this.request<T>({ method: 'PUT', path, body, headers });
  }

  patch<T = unknown>(path: string, body?: any, headers?: Record<string, string>) {
    return this.request<T>({ method: 'PATCH', path, body, headers });
  }

  delete<T = unknown>(path: string, headers?: Record<string, string>) {
    return this.request<T>({ method: 'DELETE', path, headers });
  }
}
