import "server-only";

import { StoreError } from "./errors";
import type { StoreRequestOptions, StoreResult } from "./types";
import { buildStoreUrl, isStoreResponse } from "./utils";

export async function store<T = unknown>(
  path: string,
  { token, method = "GET", body }: StoreRequestOptions = {},
): Promise<StoreResult<T>> {
  const key = process.env.SECRET_BYPASS_TOKEN;
  const baseUrl = process.env.ENDPOINT_API_URL;

  if (!key) throw new Error("Missing SECRET_BYPASS_TOKEN");
  if (!baseUrl) throw new Error("Missing ENDPOINT_API_URL");

  const response = await fetch(buildStoreUrl(path, baseUrl), {
    method,
    cache: "no-store",
    redirect: "error",
    headers: {
      Accept: "application/json",
      "x-vercel-protection-bypass": key,
      ...(token ? { "x-cart-token": token } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) throw new StoreError(response.status);

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new StoreError(502);
  }
  if (!isStoreResponse(result)) throw new StoreError(502);

  return {
    data: result.data as T,
    token: response.headers.get("x-cart-token"),
  };
}
