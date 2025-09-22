// lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api';

type RequestBody =
  | Record<string, unknown> 
  | BodyInit               
  | null                  
  | undefined;

interface RequestOptions extends Omit<RequestInit, 'body'> {
  headers?: Record<string, string>;
  body?: RequestBody; 
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { headers, body, ...rest } = options;

  const config: RequestInit = {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (body !== undefined) {
    if (typeof body === 'object' && !('body' in config)) {
      config.body = JSON.stringify(body);
    } else {
      config.body = body as BodyInit; 
    }
  }

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || 'Something went wrong');
  }

  return response.json();
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    apiFetch<T>(endpoint, { method: 'GET', ...options }),

  post: <T>(endpoint: string, data: RequestBody, options?: RequestOptions) =>
    apiFetch<T>(endpoint, { method: 'POST', body: data, ...options }),

  put: <T>(endpoint: string, data: RequestBody, options?: RequestOptions) =>
    apiFetch<T>(endpoint, { method: 'PUT', body: data, ...options }),

  delete: <T>(endpoint: string, options?: RequestOptions) =>
    apiFetch<T>(endpoint, { method: 'DELETE', ...options }),
};