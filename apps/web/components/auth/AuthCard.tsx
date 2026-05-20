import { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthCard({ title, subtitle, children }: Props) {
  return (
    <div className="w-full max-w-[260px] rounded-[14px] border border-[#222] bg-[#111] p-6">
      <div className="mb-5 font-mono text-[10px] tracking-[0.2em] text-[#444]">
        wire<span className="text-[#c8f05a]">//</span>chat
      </div>

      <h1 className="mb-1 text-[16px] font-semibold text-[#f0f0f0]">{title}</h1>

      <p className="mb-5 font-mono text-[10px] text-[#383838]">{subtitle}</p>

      {children}
    </div>
  );
}
