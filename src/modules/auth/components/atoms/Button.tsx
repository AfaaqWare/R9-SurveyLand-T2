import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "solid" | "outline";

const variants: Record<Variant, string> = {
  solid: "bg-neutral-900 text-white hover:bg-neutral-800",
  outline:
    "border border-neutral-300 bg-white text-neutral-900 shadow-sm hover:border-neutral-400 hover:bg-neutral-50 hover:shadow-md",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ variant = "solid", className = "", ...props }, ref) => (
    <button
      ref={ref}
      className={`relative flex h-14 w-full items-center justify-center rounded-2xl px-14 text-base font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
);
Button.displayName = "Button";