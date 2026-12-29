import Button from "@/components/ui/Button";

type StepProps = { onClick: () => void } | { name: string; value: string };

type QuantitySelectorProps = {
  value: number;
  max?: number;
  decrease: StepProps;
  increase: StepProps;
};

function stepProps(step: StepProps) {
  return "onClick" in step
    ? { type: "button" as const, ...step }
    : { type: "submit" as const, ...step };
}

export default function QuantitySelector({
  value,
  max,
  decrease,
  increase,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center gap-2">
      <Button
        variant="secondary"
        {...stepProps(decrease)}
        aria-label="Decrease quantity"
        disabled={value <= 1}
      >
        −
      </Button>
      <output aria-label="Quantity" className="min-w-6 text-center">
        {value}
      </output>
      <input type="hidden" name="quantity" value={value} />
      <Button
        variant="secondary"
        {...stepProps(increase)}
        aria-label="Increase quantity"
        disabled={max !== undefined && value >= max}
      >
        +
      </Button>
    </div>
  );
}
