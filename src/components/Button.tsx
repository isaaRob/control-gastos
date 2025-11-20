import type { ReactNode } from "react";

type variant = "primary" | "secondary" | "danger";
type type = "submit" | "reset" | "button";
type Props = {
  children: ReactNode;
  variant?: variant;
  type?: type;
  onClick?: () => void;
  className?: string;
};

function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: Props) {
  return (
    <button
      onClick={onClick}
      type={type}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
