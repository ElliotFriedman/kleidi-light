import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { cn } from "@/lib/utils";
import { GradientDivider } from "./shared";

interface NavItem {
  label: string;
  href: string;
  number: number;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", number: 1 },
  { label: "Policy Builder", href: "/policies", number: 2 },
  { label: "Operators", href: "/operators", number: 3 },
  { label: "Addresses", href: "/addresses", number: 4 },
  { label: "Activity", href: "/activity", number: 5 },
  { label: "Templates", href: "/templates", number: 6 },
];

function NavLink({ item }: { item: NavItem }) {
  const router = useRouter();
  const isActive =
    router.pathname === item.href ||
    (item.href !== "/" &&
      router.pathname.startsWith(item.href + "/"));

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
        isActive
          ? "bg-[#1c1c20] text-[#F0F0F3]"
          : "text-zinc-300 hover:text-zinc-200 hover:bg-zinc-900",
      )}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-full border flex items-center justify-center",
          isActive ? "border-zinc-600" : "border-zinc-700",
        )}
      >
        <span
          className={cn(
            "font-display font-light text-xs",
            isActive ? "text-[#F0F0F3]" : "text-zinc-300",
          )}
        >
          {String(item.number).padStart(2, "0")}
        </span>
      </div>
      <span className="font-body font-normal text-sm">
        {item.label}
      </span>
    </Link>
  );
}

export function PolicyEngineSidebar() {
  return (
    <aside className="w-56 sticky top-0 h-screen bg-[#111113] border-r border-zinc-800 flex flex-col overflow-y-auto">
      <div className="flex justify-center py-8">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-7 w-7"
        >
          <g transform="translate(16 16) scale(0.75) translate(-16 -16)">
            <path
              d="M9.75 5 H10.25 V14.9 L22 5 H22.8 L11.5 16 L22.8 27 H22 L10.25 17.1 V27 H9.75 Z"
              fill="#a1a1aa"
              transform="translate(6.3125 0)"
            />
            <path
              d="M9.75 5 H10.25 V14.9 L22 5 H22.8 L11.5 16 L22.8 27 H22 L10.25 17.1 V27 H9.75 Z"
              fill="#a1a1aa"
              transform="translate(-6.3125 0) translate(32 0) scale(-1 1)"
            />
          </g>
        </svg>
      </div>

      <GradientDivider />

      <nav className="flex-1 py-4 px-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      <GradientDivider />

      <div className="px-4 py-4">
        <span className="font-body font-light text-xs text-zinc-500">
          Kleidi v2.0
        </span>
      </div>
    </aside>
  );
}
