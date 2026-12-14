/** A same-site path to send people to after sign-in, or null. Rejects other sites ("//evil.com", "https://…") and odd characters. */
export function safeNext(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (!/^\/[A-Za-z0-9/_\-.?=&%]*$/.test(value) || value.startsWith("//")) return null;
  return value;
}
