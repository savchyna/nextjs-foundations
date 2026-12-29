"use client";

import Button from "@/components/ui/Button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <>
      <h2>We couldn’t load the store.</h2>
      <Button onClick={retry}>Try again</Button>
    </>
  );
}
