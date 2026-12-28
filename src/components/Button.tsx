import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  onClick?: () => void;
  wide?: boolean;
};

// The project's own button. It does not take a className: its look is set here only.
export function Button({ children, variant = "primary", type = "button", onClick, wide }: ButtonProps) {
  const look =
    variant === "primary"
      ? "bg-primary text-surface hover:bg-primary-dark active:translate-y-px focus:ring-4 focus:ring-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
      : "border border-line bg-surface text-ink hover:bg-line active:translate-y-px focus:ring-4 focus:ring-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center gap-2 rounded-md ${wide ? "p-[30px]" : "px-4 py-2"} text-sm font-medium ${look}`}>
      {children}
    </button>
  );
}
