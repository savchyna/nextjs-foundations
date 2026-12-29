import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: "404",
    robots: "NOINDEX,NOFOLLOW",
  };
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-store px-4 py-4 md:py-8">
      <h1 className="mb-6">Page not found</h1>
      <Button href="/search">Browse products</Button>
    </div>
  );
}
