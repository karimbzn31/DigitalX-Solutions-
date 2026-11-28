"use client";

import { useEffect, useState } from "react";
import { clearDemoCookie, hasDemoCookie } from "@/lib/demo-mode";

export function DemoBadge() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(hasDemoCookie());
  }, []);

  if (!active) return null;

  return (
    <div className="fixed bottom-20 left-3 z-[100] flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
      <span className="text-[11px] font-medium text-amber-300">
        Démo — données fictives
      </span>
      <button
        type="button"
        onClick={() => {
          clearDemoCookie();
          window.location.href = "/";
        }}
        className="text-[11px] text-amber-300/70 underline underline-offset-2 hover:text-amber-200"
      >
        Quitter
      </button>
    </div>
  );
}
