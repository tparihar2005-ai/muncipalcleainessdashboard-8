// Typed API client common types

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiRequestOptions {
  method: HttpMethod;
  path: string; // path relative to configured base
  params?: Record<string, string | number | boolean>;
  body?: any;
  headers?: Record<string, string>;
}

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  headers?: Record<string, string>;
}

export interface ApiError {
  status: number;
  message: string;
  code?: string;
  details?: any;
}

export interface ApiAdapter {
  request<T = unknown>(opts: ApiRequestOptions): Promise<ApiResponse<T>>;
}
