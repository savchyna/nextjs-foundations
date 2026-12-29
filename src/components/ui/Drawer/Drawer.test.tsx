// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Drawer from "./Drawer";

afterEach(cleanup);

it("opens and closes without submitting an enclosing form", () => {
  const submit = vi.fn((e: React.FormEvent) => e.preventDefault());
  render(
    <form onSubmit={submit}>
      <Drawer title="Your bag" trigger="Bag" triggerLabel="Open bag">
        <p>Cart contents</p>
      </Drawer>
    </form>,
  );
  // jsdom does not implement the native dialog methods.
  const element = screen.getByRole<HTMLDialogElement>("dialog", {
    hidden: true,
  });
  element.showModal = () => {
    element.open = true;
  };
  element.close = () => {
    element.open = false;
  };
  const trigger = screen.getByRole("button", { name: "Open bag" });
  expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "Your bag" });
  fireEvent.click(screen.getByText("Cart contents"));
  expect(dialog.hasAttribute("open")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Close drawer" }));
  expect(dialog.hasAttribute("open")).toBe(false);
  expect(submit).not.toHaveBeenCalled();
});

it("closes when a link inside is clicked, unless it opens a new tab", () => {
  render(
    <Drawer title="Your bag" trigger="Bag" triggerLabel="Open bag">
      <a href="https://example.com/tee" onClick={(e) => e.preventDefault()}>
        <span>Tee</span>
      </a>
    </Drawer>,
  );
  const element = screen.getByRole<HTMLDialogElement>("dialog", {
    hidden: true,
  });
  element.showModal = () => {
    element.open = true;
  };
  element.close = () => {
    element.open = false;
  };
  fireEvent.click(screen.getByRole("button", { name: "Open bag" }));

  fireEvent.click(screen.getByText("Tee"), { metaKey: true });
  expect(element.open).toBe(true);

  fireEvent.click(screen.getByText("Tee"));
  expect(element.open).toBe(false);
});
