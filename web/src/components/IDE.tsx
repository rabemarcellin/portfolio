import { ReactSVG } from "react-svg";

export default function IDE({ codeSVG }: { codeSVG: string }) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1e] text-white shadow-lg">
      <div className="flex items-center gap-2 bg-[#3c3c3c] px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-white/50">example.tsx — portfolio</span>
      </div>

      <div className="flex items-end border-b border-white/10 bg-[#252526]">
        <div className="border-r border-t-2 border-white/10 border-t-[#007acc] bg-[#1e1e1e] px-4 py-2 text-xs text-white/90">
          example.tsx
        </div>
      </div>

      <div className="h-[75vh] overflow-auto bg-[#1e1e1e] font-mono text-xs leading-6 md:h-screen md:text-sm">
        <ReactSVG src={codeSVG} className="h-full w-full" />
      </div>

      <div className="flex items-center justify-between bg-[#007acc] px-3 py-1 text-[11px] text-white">
        <span>TypeScript React</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
