import React from "react";
import { cn } from "@/lib/utils";

export function GradientDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent",
        className,
      )}
    />
  );
}

export function NumberedCircle({
  number,
  className,
}: {
  number: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-8 h-8 rounded-full border-2 border-zinc-600 flex items-center justify-center",
        className,
      )}
    >
      <span className="font-display font-light text-sm text-[#F0F0F3]">
        {String(number).padStart(2, "0")}
      </span>
    </div>
  );
}

export function StatusDot({
  variant,
  className,
}: {
  variant: "success" | "warning" | "error";
  className?: string;
}) {
  const colorMap = {
    success: "bg-emerald-400",
    warning: "bg-amber-400",
    error: "bg-red-400",
  };

  return (
    <div className={cn("w-2 h-2 rounded-full", colorMap[variant], className)} />
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-sm tracking-widest uppercase text-zinc-500 font-display font-light",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CardGlass({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-[#111113] border border-zinc-800 rounded-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PolicyInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full px-3 py-1.5 bg-[#141416] border border-zinc-800 rounded-md font-body font-normal text-sm text-[#F0F0F3]",
        "focus:outline-none focus:ring-1 focus:ring-zinc-700 focus:border-zinc-600",
        "placeholder:text-zinc-600",
        className,
      )}
      {...props}
    />
  );
}

export function PolicyToggle({
  checked,
  onChange,
  className,
}: {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200",
        checked ? "bg-[#F0F0F3]" : "bg-zinc-700",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-4 w-4 rounded-full shadow-sm ring-0 transition-transform duration-200",
          checked
            ? "translate-x-[22px] bg-[#0a0a0b]"
            : "translate-x-0.5 bg-zinc-400",
        )}
      />
    </button>
  );
}

export function PolicyCheckbox({
  checked,
  onChange,
  className,
}: {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "w-5 h-5 rounded border flex items-center justify-center transition-colors",
        checked
          ? "bg-[#F0F0F3] border-[#F0F0F3]"
          : "border-zinc-700 bg-transparent",
        className,
      )}
    >
      {checked && (
        <svg
          width="12"
          height="10"
          viewBox="0 0 10 8"
          fill="none"
          className="text-[#0a0a0b]"
        >
          <path
            d="M1 4L3.5 6.5L9 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

const ACTION_BADGE_COLORS: Record<string, string> = {
  SWAP: "bg-blue-400/10 text-blue-400",
  SUPPLY: "bg-emerald-400/10 text-emerald-400",
  BORROW: "bg-amber-400/10 text-amber-400",
  TRANSFER: "bg-purple-400/10 text-purple-400",
  APPROVE: "bg-zinc-400/10 text-zinc-400",
  WITHDRAW: "bg-orange-400/10 text-orange-400",
};

export function ActionBadge({
  action,
  className,
}: {
  action: string;
  className?: string;
}) {
  const colors =
    ACTION_BADGE_COLORS[action.toUpperCase()] ??
    "bg-zinc-400/10 text-zinc-400";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-display font-light",
        colors,
        className,
      )}
    >
      {action.toUpperCase()}
    </span>
  );
}

const CHAIN_BADGE_COLORS: Record<string, string> = {
  ETH: "bg-zinc-700/50 text-zinc-300",
  ARB: "bg-blue-900/30 text-blue-300",
  BASE: "bg-blue-900/30 text-blue-300",
  OP: "bg-red-900/30 text-red-300",
};

export function ChainBadge({
  chain,
  className,
}: {
  chain: string;
  className?: string;
}) {
  const colors =
    CHAIN_BADGE_COLORS[chain.toUpperCase()] ?? "bg-zinc-700/50 text-zinc-400";

  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-display font-light tracking-wider",
        colors,
        className,
      )}
    >
      {chain.toUpperCase()}
    </span>
  );
}
