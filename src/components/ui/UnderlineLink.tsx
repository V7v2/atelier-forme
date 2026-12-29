import Link from "next/link";
import type { ReactNode } from "react";

interface UnderlineLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

export function UnderlineLink({
  href,
  children,
  className = "",
  tone = "light",
}: UnderlineLinkProps) {
  const lineColor =
    tone === "dark" ? "bg-ivory" : "bg-obsidian";
  const textColor =
    tone === "dark" ? "text-ivory" : "text-obsidian";

  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-2 py-1 type-nav ${textColor} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`absolute bottom-0 left-0 h-px w-full origin-right scale-x-100 opacity-35 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 ${lineColor}`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${lineColor}`}
        aria-hidden="true"
      />
    </Link>
  );
}
