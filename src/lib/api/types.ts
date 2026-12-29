export type StoreRequestOptions = {
  token?: string;
} & (
  | { method?: "GET" | "DELETE"; body?: never }
  | { method: "POST" | "PATCH"; body?: object }
);

export type StoreResponse = {
  success: true;
  data: unknown;
};

export type StoreResult<T> = {
  data: T;
  token: string | null;
};
