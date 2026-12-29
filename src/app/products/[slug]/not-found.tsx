import Button from "@/components/ui/Button";

export default function NotFoundProduct() {
  return (
    <div className="mx-auto max-w-store px-4 py-4 md:py-8">
      <h1 className="mb-6">Product not found</h1>
      <Button href="/search">Browse products</Button>
    </div>
  );
}
