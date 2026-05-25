import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
};

const styles = {
  primary:
    "bg-[color:var(--text)] text-[color:var(--background)] shadow-[var(--shadow)] hover:bg-[color:var(--gold)] hover:text-[#17110c]",
  secondary:
    "border border-[color:var(--gold)] bg-[color:var(--surface)]/80 text-[color:var(--text)] hover:bg-[color:var(--gold)] hover:text-[#17110c]",
  ghost: "text-[color:var(--text)] hover:bg-[color:var(--surface-muted)]"
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "moroccan-corners inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition active:scale-[0.99]",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: ComponentPropsWithoutRef<typeof Link> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <Link
      className={cn(
        "moroccan-corners inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition active:scale-[0.99]",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
