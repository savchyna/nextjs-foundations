"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useDebounce } from "@/features/search/hooks/useDebounce";
import type { CategoryFilterOption } from "@/features/search/type";

import CategoryFilter from "../CategoryFilter";

export default function SearchForm({
  options,
}: {
  options: CategoryFilterOption[];
}) {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";

  const { schedule, cancel } = useDebounce();
  const [pending, start] = useTransition();

  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.current && document.activeElement !== input.current)
      input.current.value = query;
  }, [query]);

  const submit = (form: HTMLFormElement) => {
    cancel();
    const data = new FormData(form);
    const url = new URLSearchParams();

    for (const key of ["q", "category"]) {
      const value = String(data.get(key) ?? "").trim();
      if (value) url.set(key, value);
    }

    start(() =>
      router.replace("/search" + (url.size ? "?" + url : ""), {
        scroll: false,
      }),
    );
  };

  return (
    <form
      className="flex flex-wrap items-center gap-2 md:flex-nowrap md:gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit(e.currentTarget);
      }}
    >
      <Input
        className="flex-1 basis-full md:basis-0"
        ref={input}
        name="q"
        type="search"
        defaultValue={query}
        placeholder="Search products"
        aria-label="Search products"
        onChange={(e) => {
          const form = e.currentTarget.form!;
          const value = e.currentTarget.value.trim();
          cancel();

          if (!value) submit(form);
          else if (value.length >= 3) schedule(() => submit(form));
        }}
      />
      <CategoryFilter active={category} options={options} submit={submit} />
      <Button disabled={pending}>Search</Button>
    </form>
  );
}
