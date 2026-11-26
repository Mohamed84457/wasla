import type { ReactNode, ButtonHTMLAttributes } from "react";
// components
import { Spinner } from "@/components/ui/spinner";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: ReactNode;
  isLoading?: boolean;
}

const Button = ({
  label,
  icon,
  isLoading = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`w-full text-xl lg:text-base  group flex cursor-pointer justify-center items-center gap-2
        rounded-md bg-primary-color px-3 py-3
        text-primary-text shadow-md
        transition-all duration-150
        active:scale-95 active:translate-y-1
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}`}
      {...props}
    >
      {icon && (
        <span className="transition-transform duration-150 group-hover:-translate-x-1 group-active:translate-x-1">
          {icon}
        </span>
      )}

      <span>{isLoading ? <Spinner /> : label}</span>
    </button>
  );
};

export default Button;
