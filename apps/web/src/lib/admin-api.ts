"use client";

import { API_URL } from "@/lib/api";

const TOKEN_KEY = "nile_admin_token";
const USER_KEY = "nile_admin_user";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN" | "EDITOR";
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setSession(token: string, user: AdminUser) {
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export class AdminApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  if (res.status === 401) {
    clearSession();
    if (typeof window !== "undefined" && !window.location.pathname.endsWith("/admin/login/")) {
      window.location.href = "/admin/login/";
    }
    throw new AdminApiError("Not authorized", 401);
  }

  const json = await res.json().catch(() => ({ success: false, message: "Invalid server response" }));
  if (!res.ok || !json.success) {
    throw new AdminApiError(json.message || `Request failed (${res.status})`, res.status);
  }
  return json;
}

export async function login(email: string, password: string) {
  const json = await request<{ success: true; token: string; user: AdminUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  setSession(json.token, json.user);
  return json.user;
}

export function adminGet<T = any>(path: string) {
  return request<{ success: true; data: T; total?: number }>(`/api/admin${path}`);
}

export function adminPost<T = any>(path: string, body: unknown) {
  return request<{ success: true; data: T }>(`/api/admin${path}`, { method: "POST", body: JSON.stringify(body) });
}

export function adminPut<T = any>(path: string, body: unknown) {
  return request<{ success: true; data: T }>(`/api/admin${path}`, { method: "PUT", body: JSON.stringify(body) });
}

export function adminDelete(path: string) {
  return request<{ success: true }>(`/api/admin${path}`, { method: "DELETE" });
}

export function mediaSrc(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path) || path.startsWith("//") || path.startsWith("data:")) return path;
  const rel = path.startsWith("/media") ? path.replace(/^\/media\/?/, "/") : path;
  return rel.startsWith("/uploads/") ? `${API_URL}${rel}` : path;
}

export async function uploadMedia(file: File, meta: { alt?: string; title?: string } = {}) {
  const token = getToken();
  const form = new FormData();
  form.append("file", file);
  if (meta.alt) form.append("alt", meta.alt);
  if (meta.title) form.append("title", meta.title);
  const res = await fetch(`${API_URL}/api/admin/media/upload`, {
    method: "POST",
    headers: token ? { authorization: `Bearer ${token}` } : undefined,
    body: form
  });
  const json = await res.json().catch(() => ({ success: false, message: "Upload failed" }));
  if (!res.ok || !json.success) throw new AdminApiError(json.message || "Upload failed", res.status);
  return json.data;
}
