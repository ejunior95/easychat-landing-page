import { API_BASE_URL } from "@/config/env";

/** Erro da API: `status` HTTP (0 = sem rede ou sem `VITE_BASE_URL`) e o `code` do corpo, se houver. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string | null,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type Method = "GET" | "POST" | "PUT" | "PATCH";

interface RequestOptions {
  method?: Method;
  body?: unknown;
  signal?: AbortSignal;
}

/**
 * Chama a API com o cookie da sessão do painel (`credentials: "include"`). Toda chamada que
 * muda algo vai com corpo JSON, mesmo vazio: o back exige `Content-Type: application/json`
 * nessas rotas (é o que obriga o preflight do CORS e protege contra CSRF).
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!API_BASE_URL) throw new ApiError(0, "NO_API", "VITE_BASE_URL não definida");
  const method = options.method ?? "GET";
  const init: RequestInit = {
    method,
    credentials: "include",
    signal: options.signal,
    headers: { Accept: "application/json" },
  };
  if (method !== "GET") {
    init.headers = { Accept: "application/json", "Content-Type": "application/json" };
    init.body = JSON.stringify(options.body ?? {});
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, init);
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new ApiError(0, "NETWORK", "Sem conexão com a API");
  }
  if (response.status === 204) return undefined as T;

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const body = (data ?? {}) as { code?: unknown; message?: unknown };
    throw new ApiError(
      response.status,
      typeof body.code === "string" ? body.code : null,
      typeof body.message === "string" ? body.message : `HTTP ${response.status}`,
    );
  }
  return data as T;
}

export const isAbortError = (error: unknown): boolean =>
  error instanceof DOMException && error.name === "AbortError";
