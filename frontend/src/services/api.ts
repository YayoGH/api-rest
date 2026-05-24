const DEFAULT_API_URL = 'http://localhost:3000/api';

function normalizeApiUrl(url: string) {
  return url.replace(/\/+$/, '');
}

const API_URL = normalizeApiUrl(import.meta.env.VITE_API_URL ?? DEFAULT_API_URL);

interface ApiOptions extends RequestInit {
  token?: string | null;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function isJsonResponse(contentType: string | null) {
  return contentType?.includes('application/json') ?? false;
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type');
  const payload = isJsonResponse(contentType)
    ? ((await response.json()) as { message?: string } & T)
    : null;

  if (!response.ok) {
    const fallbackMessage = response.status === 401 ? 'Tu sesion ya no es valida. Volve a iniciar sesion.' : 'Ocurrio un error inesperado';
    throw new ApiError(payload?.message ?? fallbackMessage, response.status);
  }

  return (payload ?? (undefined as T));
}
