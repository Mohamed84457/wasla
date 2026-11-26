import type { InputHTMLAttributes, ReactNode } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export default function InputField({
  label,
  error,
  id,
  icon,
  className = "",
  ...props
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-sm font-medium text-secondary-text"
      >
        {label}
      </label>

      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-text">
            {icon}
          </div>
        )}
        <input
          id={id}
          className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:border-primary-color focus:ring-2 focus:ring-ring/20 ${
            icon ? "pl-11" : ""
          } ${error ? "border-error-color" : "border-input"} ${className}`}
          aria-invalid={!!error}
          {...props}
        />
      </div>

      {error && (
        <p className="text-sm text-error-color">
          {error}
        </p>
      )}
    </div>
  );
}
