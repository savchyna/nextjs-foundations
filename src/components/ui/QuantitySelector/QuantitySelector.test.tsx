// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import AddToCart from "@/features/cart/components/AddToCart";
import CartControls from "@/features/cart/components/CartControls";
import { changeCart } from "@/features/cart/actions";
import { OPEN_CART_DRAWER_EVENT } from "@/features/cart/constants";

vi.mock("@/features/cart/actions", () => ({ changeCart: vi.fn() }));
const submit = vi.mocked(changeCart);
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  submit.mockReset();
});
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name });
const plus = () => button("Increase quantity");
const minus = () => button("Decrease quantity");
const quantity = () => screen.getByLabelText("Quantity").textContent;
const product = (maxQty: number) => (
  <AddToCart id="tee" maxQty={maxQty} inCart={0} />
);

it("steps locally between 1 and the available quantity", () => {
  render(product(2));
  expect(quantity()).toBe("1");
  expect(minus().disabled).toBe(true);
  fireEvent.click(plus());
  expect(quantity()).toBe("2");
  expect(plus().disabled).toBe(true);
  fireEvent.click(minus());
  expect(quantity()).toBe("1");
  expect(submit).not.toHaveBeenCalled();
});

it("clamps the display, next step and submitted quantity when stock drops", async () => {
  submit.mockResolvedValue({ message: "Added" });
  const { rerender } = render(product(5));
  for (let i = 0; i < 4; i++) fireEvent.click(plus());
  rerender(product(2));
  expect(quantity()).toBe("2");
  expect(plus().disabled).toBe(true);
  fireEvent.click(minus());
  expect(quantity()).toBe("1");
  fireEvent.click(plus());
  fireEvent.click(button("Add to Cart"));
  await screen.findByText("Added");
  expect(Object.fromEntries(submit.mock.calls[0][1])).toEqual({
    id: "tee",
    op: "add",
    quantity: "2",
  });
});

it("hides the selector when no units are available and recovers on restock", () => {
  const { rerender } = render(product(0));
  expect(screen.queryByLabelText("Quantity")).toBeNull();
  expect(screen.queryByRole("button", { name: "Add to Cart" })).toBeNull();
  rerender(product(3));
  expect(quantity()).toBe("1");
  expect(plus().disabled).toBe(false);
});

it("does not show a zero quantity after a stock rejection", async () => {
  submit.mockResolvedValue({
    message: "Only 2 available. You already have 2 in your bag.",
    stockLimit: 2,
  });
  render(<AddToCart id="tee" maxQty={4} inCart={2} />);

  fireEvent.click(button("Add to Cart"));

  expect(
    await screen.findByText(
      "Only 2 available. You already have 2 in your bag.",
    ),
  ).toBeTruthy();
  expect(screen.queryByLabelText("Quantity")).toBeNull();
  expect(screen.queryByRole("button", { name: "Add to Cart" })).toBeNull();
});

it("ignores an old stock limit after a successful add", async () => {
  submit.mockResolvedValue({
    message: "Added to bag.",
    stockLimit: 2,
    added: true,
  });
  const dispatch = vi.spyOn(window, "dispatchEvent");
  const { rerender } = render(<AddToCart id="tee" maxQty={4} inCart={0} />);

  fireEvent.click(button("Add to Cart"));
  await waitFor(() =>
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: OPEN_CART_DRAWER_EVENT }),
    ),
  );
  rerender(<AddToCart id="tee" maxQty={3} inCart={2} />);

  expect(quantity()).toBe("1");
  expect(button("Add to Cart").disabled).toBe(false);
  dispatch.mockRestore();
});

it.each([
  ["Increase quantity", "more"],
  ["Decrease quantity", "less"],
  ["Remove", "remove"],
])("submits the correct cart operation for %s", async (name, op) => {
  submit.mockResolvedValue({ message: "Updated" });
  render(<CartControls id="tee" amount={2} />);
  fireEvent.click(button(name));
  await screen.findByText("Updated");
  expect(Object.fromEntries(submit.mock.calls[0][1])).toEqual({
    id: "tee",
    op,
    quantity: "2",
  });
});

it("uses a stock limit returned by the server without reducing the existing cart quantity", async () => {
  submit.mockResolvedValue({ message: "Stock changed", stockLimit: 1 });
  render(<CartControls id="tee" amount={2} />);
  fireEvent.click(plus());
  await screen.findByText("Stock changed");
  expect(quantity()).toBe("2");
  expect(plus().disabled).toBe(true);
  expect(minus().disabled).toBe(false);
});

it("disables all cart operations while a request is pending", async () => {
  const { promise, resolve } = Promise.withResolvers<{ message: string }>();
  submit.mockReturnValue(promise);
  render(<CartControls id="tee" amount={2} />);
  fireEvent.click(plus());
  await waitFor(() => expect(plus().matches(":disabled")).toBe(true));
  expect(minus().matches(":disabled")).toBe(true);
  expect(button("Remove").matches(":disabled")).toBe(true);
  resolve({ message: "Done" });
  await screen.findByText("Done");
  expect(plus().matches(":disabled")).toBe(false);
});
