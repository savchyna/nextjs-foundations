import type { StoreResponse } from "./types";

export function buildStoreUrl(path: string, baseUrl: string): URL {
  let base: URL;
  try {
    base = new URL(baseUrl);
  } catch {
    throw new Error("Invalid ENDPOINT_API_URL");
  }

  if (
    !["https:", "http:"].includes(base.protocol) ||
    base.username ||
    base.password
  ) {
    throw new Error("Invalid ENDPOINT_API_URL");
  }

  // Preserve the configured /api prefix even for paths such as /products.
  if (!base.pathname.endsWith("/")) base.pathname += "/";

  let url: URL;
  try {
    url = new URL(path.replace(/^\/+/, ""), base);
  } catch {
    throw new Error("Invalid store path");
  }
  if (
    url.origin !== base.origin ||
    !url.pathname.startsWith(base.pathname) ||
    url.username ||
    url.password
  ) {
    throw new Error("Invalid store path");
  }

  return url;
}

export function isStoreResponse(value: unknown): value is StoreResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    value.success === true &&
    "data" in value
  );
}
