"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import Button from "@/components/ui/Button";

function isOutside(event: MouseEvent, element: Element) {
  const bounds = element.getBoundingClientRect();

  return (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  );
}

export default function Drawer({
  title,
  trigger,
  triggerLabel,
  triggerClassName,
  openEvent,
  children,
}: {
  title: string;
  trigger: ReactNode;
  triggerLabel: string;
  triggerClassName?: string;
  openEvent?: string;
  children: ReactNode;
}) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!openEvent) return;

    const openDrawer = () => {
      if (!ref.current?.open) ref.current?.showModal();
    };

    window.addEventListener(openEvent, openDrawer);
    return () => window.removeEventListener(openEvent, openDrawer);
  }, [openEvent]);

  return (
    <>
      <Button
        type="button"
        aria-haspopup="dialog"
        variant="default"
        className={triggerClassName}
        aria-label={triggerLabel}
        onClick={() => ref.current?.showModal()}
      >
        {trigger}
      </Button>
      <dialog
        className="ml-auto h-dvh max-h-none w-full max-w-120 overflow-y-auto overscroll-contain px-6 pb-4 backdrop:bg-black/40"
        aria-labelledby={titleId}
        ref={ref}
        onClick={(event) => {
          const dialog = event.currentTarget;
          const target = event.target as Element;
          const opensNewTab =
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

          const clickedLink = !opensNewTab && target.closest("a[href]");
          const clickedBackdrop = target === dialog && isOutside(event, dialog);

          if (clickedLink || clickedBackdrop) dialog.close();
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white py-4">
          <h2 id={titleId}>{title}</h2>
          <Button
            type="button"
            aria-label="Close drawer"
            onClick={() => ref.current?.close()}
            variant="default"
            className="size-5 shrink-0 text-2xl hover:opacity-60"
          >
            ×
          </Button>
        </div>
        {children}
      </dialog>
    </>
  );
}
