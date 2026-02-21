import React from "react";
import { cn } from "@/lib/utils";

export function GradientDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent",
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
        "w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center",
        className,
      )}
    >
      <span className="font-display font-light text-sm">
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
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-red-500",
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
        "text-sm tracking-widest uppercase text-gray-400 font-display font-light",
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
        "bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg shadow-sm",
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
        "w-full px-3 py-1.5 bg-white border border-gray-200 rounded-md font-body font-light text-sm text-gray-900",
        "focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300",
        "placeholder:text-gray-400",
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
        "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200",
        checked ? "bg-black" : "bg-gray-200",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200",
          checked ? "translate-x-6" : "translate-x-1",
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
        "w-4 h-4 rounded border flex items-center justify-center transition-colors",
        checked
          ? "bg-black border-black text-white"
          : "border-gray-300 bg-white",
        className,
      )}
    >
      {checked && (
        <svg
          width="10"
          height="8"
          viewBox="0 0 10 8"
          fill="none"
          className="text-white"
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
  SWAP: "bg-blue-50 text-blue-700 border-blue-200",
  SUPPLY: "bg-emerald-50 text-emerald-700 border-emerald-200",
  BORROW: "bg-amber-50 text-amber-700 border-amber-200",
  TRANSFER: "bg-purple-50 text-purple-700 border-purple-200",
  APPROVE: "bg-gray-50 text-gray-600 border-gray-200",
  WITHDRAW: "bg-red-50 text-red-700 border-red-200",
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
    "bg-gray-50 text-gray-600 border-gray-200";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-display font-light border",
        colors,
        className,
      )}
    >
      {action.toUpperCase()}
    </span>
  );
}

const CHAIN_BADGE_COLORS: Record<string, string> = {
  ETH: "bg-blue-50 text-blue-800",
  ARB: "bg-sky-50 text-sky-800",
  BASE: "bg-blue-50 text-blue-700",
  OP: "bg-red-50 text-red-700",
};

export function ChainBadge({
  chain,
  className,
}: {
  chain: string;
  className?: string;
}) {
  const colors =
    CHAIN_BADGE_COLORS[chain.toUpperCase()] ?? "bg-gray-50 text-gray-600";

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
