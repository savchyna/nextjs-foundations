import { getPromotion } from "@/features/home/queries";

export default async function PromoBanner() {
  const { code, active, description, title } = await getPromotion();

  if (!active || !code || !description || !title) {
    return null;
  }

  return (
    <aside className="bg-ink text-white p-2 mb-4 text-center text-sm leading-[1.7]">
      <strong className="uppercase">{title}</strong>. {description} Code:
      <code className="px-2">{code}</code>
    </aside>
  );
}
