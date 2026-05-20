import {
  ButtonHTMLAttributes,
} from "react";

type Props =
  ButtonHTMLAttributes<HTMLButtonElement>;

export function AuthButton({
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className="mt-1 w-full rounded-md bg-[#c8f05a] py-2 text-[12px] font-semibold text-[#0a0a0a] transition hover:bg-[#d4f46a] active:scale-[0.98] disabled:opacity-50"
    >
      {children}
    </button>
  );
}