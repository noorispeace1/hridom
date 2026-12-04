"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_TEXT } from "@/data/navigation";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      id="announcement-bar"
      className="relative z-50 flex h-7 w-full items-center justify-center bg-[#140606] px-8 text-[10px] font-normal tracking-[0.04em] text-white sm:text-[11px]"
    >
      <div className="flex max-w-full items-center gap-2 truncate">
        <span className="truncate">{ANNOUNCEMENT_TEXT}</span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close announcement"
          className="inline-flex shrink-0 items-center justify-center p-0.5 text-white/75 transition-colors hover:text-white cursor-pointer"
        >
          <X className="h-3 w-3 stroke-[1.6]" />
        </button>
      </div>
    </div>
  );
}
