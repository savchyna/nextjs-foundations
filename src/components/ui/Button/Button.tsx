import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary: "bg-neutral-950 px-4 py-3 text-white hover:bg-neutral-800",
  secondary: "bg-neutral-100 px-4 py-3 text-black hover:bg-neutral-200",
  default: "bg-transparent text-inherit",
} as const;

type ButtonProps = { variant?: keyof typeof variants } & (
  | (ComponentProps<"button"> & { href?: never })
  | (ComponentProps<typeof Link> & { disabled?: never })
);

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55 gap-1",
    variants[variant],
    className,
  );

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return <button {...props} className={classes} />;
}
