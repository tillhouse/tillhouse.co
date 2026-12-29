import Link from "next/link";
import { ReactNode } from "react";

/** "light" and "lightOutline" are for the blue closing band. */
type ButtonVariant = "primary" | "outline" | "light" | "lightOutline";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  external?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border-accent bg-accent text-white hover:bg-accent/90 focus:ring-accent",
  outline:
    "border-accent bg-transparent text-accent hover:bg-accent hover:text-white focus:ring-accent",
  light:
    "border-white bg-white text-accent hover:bg-gray-100 focus:ring-white focus:ring-offset-accent",
  lightOutline:
    "border-white bg-transparent text-white hover:bg-white hover:text-accent focus:ring-white focus:ring-offset-accent",
};

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  className = "",
  type = "button",
  external = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 text-base border-2 font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedStyles}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {children}
    </button>
  );
}

