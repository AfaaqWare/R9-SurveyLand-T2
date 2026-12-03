interface Props {
  size?: "xs" | "sm" | "base" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "disabled" | "success" | "error" | "white";
  weight?: "regular" | "medium" | "bold" | "extrabold";
  center?: boolean;
  className?: string;
  children: React.ReactNode;
}

const sizeStyles = {
  xs: "ds-text-xs",
  sm: "ds-text-sm",
  base: "ds-text-base",
  md: "ds-text-md",
  lg: "ds-text-lg",
  xl: "ds-text-xl",
};

const weightStyles = {
  regular: "ds-text-regular",
  medium: "ds-text-medium",
  bold: "ds-text-bold",
  extrabold: "ds-text-extrabold",
};

const colorStyles = {
  primary: "ds-text-primary",
  secondary: "ds-text-secondary",
  disabled: "ds-text-disabled",
  success: "ds-text-success",
  error: "ds-text-error",
  white: "text-white",
};

function Text({
  size = "md",
  color = "primary",
  weight = "regular",
  center = false,
  className = "",
  children,
}: Props) {
  return (
    <p
      className={`
        ${sizeStyles[size]}
        ${weightStyles[weight]}
        ${colorStyles[color]}
        ${center ? "text-center" : "text-right"}
        ${className}
      `}
    >
      {children}
    </p>
  );
}

export default Text;
