import { cn } from "@/lib/utils";
import React from "react";

interface TextProp {
  children?: React.ReactNode;
  center?: boolean;
  variant?: "primary" ;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Text({
  children,
  center = false,
  variant = "primary",
  size = "md",
  className,
}: TextProp) {
  const sizes = {
    sm: "text-sm md:text-base",
    md: "text-base ",
    lg: "text-lg",
  };
  const variants = {
    primary: "ds-text-blue-dark"
  };


  return (
    <p
      className={cn(
        sizes[size],
        variants[variant],
        center ? "text-center" : "",
        className,
      )}
    >
      {children}
    </p>
  );
}
