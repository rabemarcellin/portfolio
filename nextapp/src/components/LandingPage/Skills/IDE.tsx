"use client";

import MdView from "../../ui/markdown/MdView";

export default function IDE({ code }: { code: string }) {
  return (
    <div className="flex aspect-video w-full flex-col overflow-hidden rounded-xl border border-foreground/20 bg-primary text-primary-foreground shadow-lg">
      <div className="flex items-center gap-2 border-b border-foreground/10 bg-foreground/10 px-4 py-2.5">
        <span className="size-3 rounded-full bg-chrome-close" />
        <span className="size-3 rounded-full bg-chrome-minimize" />
        <span className="size-3 rounded-full bg-chrome-zoom" />
        <span className="ml-2 text-xs opacity-60">example.tsx — portfolio</span>
      </div>

      <div className="flex items-end border-b border-foreground/10">
        <div className="border-r border-t-2 border-foreground/10 border-t-secondary bg-primary px-4 py-2 text-xs">
          example.tsx
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto font-mono text-xs leading-6 md:text-sm">
        <MdView content={code} />
      </div>
    </div>
  );
}
