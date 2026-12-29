import { CART_OPERATION } from "./constants";

const operations = Object.values(CART_OPERATION);

export function parseCartChange(form: FormData) {
  const id = form.get("id");
  const submittedOp = form.get("op");
  const operation = operations.find((op) => op === submittedOp);
  const amount = Number(form.get("quantity"));

  if (
    typeof id !== "string" ||
    !/^[\w-]+$/.test(id) ||
    !operation ||
    !Number.isSafeInteger(amount) ||
    amount < 1
  ) {
    return null;
  }

  return { id, operation, amount };
}
