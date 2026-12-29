export class StoreError extends Error {
  constructor(public readonly status: number) {
    super(`Store request failed (${status})`);
    this.name = "StoreError";
  }
}
