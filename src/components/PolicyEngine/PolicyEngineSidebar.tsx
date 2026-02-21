import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { cn } from "@/lib/utils";
import { NumberedCircle, GradientDivider } from "./shared";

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
        "flex items-center gap-3 px-4 py-3 transition-colors relative",
        isActive
          ? "border-l-2 border-black text-black"
          : "border-l-2 border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50",
      )}
    >
      <NumberedCircle
        number={item.number}
        className={cn(isActive && "border-black")}
      />
      <span
        className={cn(
          "font-body font-light text-sm",
          isActive && "font-normal",
        )}
      >
        {item.label}
      </span>
    </Link>
  );
}

export function PolicyEngineSidebar() {
  return (
    <aside className="w-64 sticky top-0 h-screen bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="px-6 py-6">
        <span className="font-display font-light text-sm tracking-widest uppercase text-gray-400">
          Policy Engine
        </span>
      </div>

      <GradientDivider />

      <nav className="flex-1 py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      <GradientDivider />

      <div className="px-6 py-4">
        <span className="font-body font-light text-xs text-gray-400">
          Kleidi v2.0
        </span>
      </div>
    </aside>
  );
}
