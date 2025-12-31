export const AUTH_TOKEN_KEY = "auth_token";

export function isAuthed(): boolean {
  return localStorage.getItem(AUTH_TOKEN_KEY) !== null;
}

export function login(email: string, password: string): { ok: true } | { ok: false; error: string } {
  if (email === "test@example.com" && password === "password123") {
    localStorage.setItem(AUTH_TOKEN_KEY, "demo-token");
    return { ok: true };
  }
  return { ok: false, error: "Invalid credentials" };
}

export function logout(): void {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

