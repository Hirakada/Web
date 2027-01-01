import {
  cloneElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  asChild?: boolean;
}

export default function Button({
  children,
  startIcon,
  endIcon,
  asChild = false,
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2",
    "rounded-(--radius-button)",
    "border border-(--color-border-strong)",
    "bg-(--color-surface-elevated)",
    "text-(--text-high-emphasis)",
    "shadow-(--shadow-base)",
    "px-4 py-2.5",
    "font-medium",
    "transition-[transform,box-shadow,border-color,background-color] duration-200",
    "hover:-translate-y-0.5",
    "hover:border-(--color-primary)",
    "hover:shadow-(--shadow-lg)",
    "active:translate-y-0",
    "active:shadow-none",
    "disabled:pointer-events-none disabled:opacity-50",
    className,
  ].join(" ");

  if (asChild) {
    if (!isReactElement(children)) {
      throw new Error("Button with asChild requires a single element child.");
    }

    const child = children as ReactElement<{ className?: string }>;

    return cloneElement(child, {
      className: [classes, child.props.className].filter(Boolean).join(" "),
      ...props,
    });
  }

  return (
    <button className={classes} {...props}>
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
}

function isReactElement(value: ReactNode): value is ReactElement {
  return typeof value === "object" && value !== null && "type" in value;
}