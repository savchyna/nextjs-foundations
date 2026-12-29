"use client";

import { useRef, useEffect } from "react";
import { SEARCH_DELAY_MS } from "@/constants";

export function useDebounce() {
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const cancel = () => {
    clearTimeout(timer.current);
  };

  const schedule = (fn: () => void) => {
    cancel();
    timer.current = window.setTimeout(fn, SEARCH_DELAY_MS);
  };

  return { schedule, cancel };
}
