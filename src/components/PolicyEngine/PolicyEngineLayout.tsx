import React from "react";
import { PolicyEngineSidebar } from "./PolicyEngineSidebar";

export function PolicyEngineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white text-[#222]">
      <PolicyEngineSidebar />

      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b border-gray-200 flex items-center px-6 sticky top-0 bg-white z-10">
          <span className="font-display font-light text-sm tracking-widest uppercase text-gray-400">
            Kleidi Policy Engine
          </span>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
