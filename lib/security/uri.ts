/**
 * Decodes a route value without allowing malformed percent-encoding to turn a
 * user-controlled URL into an unhandled URIError.
 */
export function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
