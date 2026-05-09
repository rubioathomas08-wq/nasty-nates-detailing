import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: Props) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-full font-display font-semibold tracking-wide text-sm uppercase transition-all duration-300";
  const styles =
    variant === "primary"
      ? "bg-primary text-dark-bg hover:bg-primary-hover hover:shadow-glow"
      : "border border-off-white/20 text-off-white hover:border-primary hover:text-primary";

  const classes = `${base} ${styles} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
