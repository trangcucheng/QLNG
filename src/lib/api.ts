// Tầng gọi API dùng chung cho toàn FE.
// - Gắn base URL từ NEXT_PUBLIC_API_URL
// - Tự đính JWT Bearer (đọc từ localStorage)
// - Parse JSON, ném lỗi có message rõ ràng
// - Gặp 401 => xoá token + chuyển về /signin

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export const TOKEN_KEY = "accessToken";
export const REFRESH_KEY = "refreshToken";
export const USER_KEY = "authUser";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setSession(accessToken: string, refreshToken?: string, user?: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  // query params -> ?a=1&b=2 (bỏ qua undefined/null/"")
  params?: Record<string, string | number | boolean | undefined | null>;
  auth?: boolean; // mặc định true; đặt false cho endpoint công khai
  signal?: AbortSignal;
}

function buildQuery(params?: ApiOptions["params"]): string {
  if (!params) return "";
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") usp.append(k, String(v));
  });
  const q = usp.toString();
  return q ? `?${q}` : "";
}

export async function apiFetch<T = unknown>(
  path: string,
  opts: ApiOptions = {}
): Promise<T> {
  const { method = "GET", body, params, auth = true, signal } = opts;

  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";

  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}${buildQuery(params)}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  if (res.status === 401) {
    clearSession();
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/signin")) {
      window.location.href = "/signin";
    }
    throw new ApiError("Phiên đăng nhập đã hết hạn", 401);
  }

  // Một số endpoint (ảnh) trả về không phải JSON — nhưng ở đây ta chỉ dùng JSON.
  const text = await res.text();
  const data = text ? safeJson(text) : null;

  if (!res.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Yêu cầu thất bại (${res.status})`;
    throw new ApiError(Array.isArray(message) ? message.join(", ") : message, res.status);
  }

  return data as T;
}

function safeJson(text: string): any {
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

// URL ảnh QR (endpoint trả PNG trực tiếp)
export function qrImageUrl(code: string): string {
  return `${API_URL}/qr-code/image?code=${encodeURIComponent(code)}`;
}
