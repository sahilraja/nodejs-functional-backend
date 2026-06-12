// ─── Pure functions — no side effects, no state ──────────────────────────────

export interface HelloResponse {
  message: string;
  timestamp: string;
  mode: string;
  requestedName: string | null;
}

export const greet = (name: string | null): string => {
  // 👉 Breakpoint here to inspect `name` as it arrives from the request
  return name ? `Hello, ${name}! 👋` : 'Hello, World! 👋';
};

export const buildHelloResponse = (name: string | null): HelloResponse => {
  const message = greet(name);

  // 👉 Breakpoint here to inspect the full response object before sending
  return {
    message,
    timestamp: new Date().toISOString(),
    mode: 'functional',
    requestedName: name,
  };
};
