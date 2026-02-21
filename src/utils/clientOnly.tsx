import dynamic from "next/dynamic";
import React from "react";

export function withClientOnly<P extends Record<string, unknown>>(
  Component: React.ComponentType<P>,
) {
  return dynamic(() => Promise.resolve(Component), { ssr: false });
}
