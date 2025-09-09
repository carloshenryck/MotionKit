"use client";

import { ReactNode } from "react";

export function Preview({ children }: { children: ReactNode }) {
  return (
    <div className="w-full aspect-video rounded-md border border-white/10 flex items-center justify-center px-12">
      {children}
    </div>
  );
}
