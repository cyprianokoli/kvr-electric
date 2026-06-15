import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "secondary-light" | "secondary-dark";
  href?: string;
};

const variantClasses = {
  primary:
    "bg-copper text-carbon hover:bg-copper-light border border-transparent",
  secondary:
    "border border-carbon bg-transparent text-carbon hover:bg-surface-container-high",
  "secondary-light":
    "border border-white bg-transparent text-white hover:bg-white/10",
  "secondary-dark":
    "border border-carbon bg-transparent text-carbon hover:bg-surface-container-high",
};

export function Button({
  variant = "primary",
  className,
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center px-6 py-4 font-mono text-sm font-bold uppercase transition-colors",
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
