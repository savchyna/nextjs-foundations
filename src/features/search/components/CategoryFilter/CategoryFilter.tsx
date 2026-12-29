import Select from "@/components/ui/Select";
import type { CategoryFilterOption } from "@/features/search/type";

export default function CategoryFilter({
  active,
  options,
  submit,
}: {
  active: string;
  options: CategoryFilterOption[];
  submit: (form: HTMLFormElement) => void;
}) {
  return (
    <Select
      className="flex-1 md:flex-none"
      key={active}
      name="category"
      aria-label="Category"
      defaultValue={active}
      onChange={(e) => submit(e.currentTarget.form!)}
    >
      <option value="">All categories</option>
      {options.map((option) => (
        <option key={option.slug} value={option.slug}>
          {option.name} ({option.productCount})
        </option>
      ))}
    </Select>
  );
}
