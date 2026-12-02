"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ── Button (moulded key furrow) ─────────────────────── */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-pill font-body font-medium whitespace-nowrap select-none touch-manipulation transition-[color,background-color,border-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-[color:var(--color-accent)] focus-visible:outline-offset-2 disabled:opacity-55 disabled:cursor-not-allowed active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-[#ffffff] border border-[color-mix(in_oklab,var(--color-accent)_78%,var(--color-ink))] shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(0,0,0,0.10)] hover:brightness-95",
        secondary:
          "bg-paper-2 text-[#1f3038] border border-rule shadow-[inset_0_1px_0_var(--color-sheet),0_1px_1px_var(--color-rule)] hover:border-ink",
        outline: "bg-transparent text-[#1f3038] border border-ink hover:bg-paper-2",
        ghost: "bg-transparent text-[#33454d] border border-transparent hover:text-[#1f3038] hover:bg-paper-3",
        danger: "bg-paper-2 text-[#1f3038] border border-ink hover:bg-paper-3",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-12 px-6 text-base",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, href, ...props }, ref) => {
    const cls = cn(buttonVariants({ variant, size }), className);
    if (href) return <Link href={href} className={cls} {...(props as object)} />;
    return <button ref={ref} className={cls} {...props} />;
  },
);
Button.displayName = "Button";

/* ── Card (border, no shadow) ────────────────────────── */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-card className={cn("rounded-card border border-rule bg-paper-2", className)} {...props} />;
}
export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1 p-6", className)} {...props} />;
}
export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("font-display text-lg font-semibold tracking-tight text-ink", className)} {...props} />;
}
export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}
export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}

/* ── Form controls ───────────────────────────────────── */
export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label ref={ref} className={cn("block text-sm font-medium text-ink", className)} {...props} />
));
Label.displayName = "Label";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-12 w-full rounded-[8px] border border-muted bg-sheet px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1 disabled:opacity-55",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

/** Input kata sandi dengan tombol lihat/sembunyikan (ikon mata). */
export function PasswordInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="relative">
      <Input type={show ? "text" : "password"} className={cn("pr-12", className)} {...props} />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={show}
        className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[6px] text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-[8px] border border-muted bg-sheet px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1 disabled:opacity-55",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "h-12 w-full rounded-[8px] border border-muted bg-sheet px-3.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-1 disabled:opacity-55",
      className,
    )}
    {...props}
  />
));
Select.displayName = "Select";

export function Field({
  label,
  hint,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

/* ── Badge ───────────────────────────────────────────── */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-pill border px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-rule bg-paper-3 text-ink-2",
        aktif: "border-[color-mix(in_oklab,var(--color-green)_30%,var(--color-rule))] bg-green-soft text-green",
        draft: "border-rule bg-paper-2 text-muted",
        ditutup: "border-rule bg-paper-3 text-muted",
        hangat: "border-[color-mix(in_oklab,var(--color-accent)_30%,var(--color-rule))] bg-accent-soft text-accent-ink",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/* ── Progress ────────────────────────────────────────── */
export function Progress({ value, tone = "accent", className }: { value: number; tone?: "accent" | "green"; className?: string }) {
  return (
    <div className={cn("h-3.5 w-full overflow-hidden rounded-[2px] bg-paper-3", className)}>
      <div
        className={cn("h-full rounded-[2px]", tone === "green" ? "bg-green" : "bg-accent")}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

/* ── Separator ───────────────────────────────────────── */
export function Separator({ className, strong }: { className?: string; strong?: boolean }) {
  return <hr className={cn("my-0 border-0", strong ? "border-t border-ink" : "border-t border-rule", className)} />;
}

/* ── Alert ───────────────────────────────────────────── */
export function Alert({
  children,
  tone = "info",
  className,
}: {
  children: React.ReactNode;
  tone?: "info" | "sukses" | "peringatan";
  className?: string;
}) {
  const tones = {
    info: "bg-paper-3 text-ink-2 border-rule",
    sukses: "bg-green-soft text-green border-[color-mix(in_oklab,var(--color-green)_30%,var(--color-rule))]",
    peringatan: "bg-accent-soft text-accent-ink border-[color-mix(in_oklab,var(--color-accent)_30%,var(--color-rule))]",
  };
  return (
    <div role="status" className={cn("rounded-card border px-4 py-3 text-sm", tones[tone], className)}>
      {children}
    </div>
  );
}

/* ── Spinner ─────────────────────────────────────────── */
export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent", className)}
    />
  );
}
