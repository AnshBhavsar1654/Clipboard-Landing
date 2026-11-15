import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image src="/icon.png" alt="" width={28} height={28} className="h-7 w-7 rounded-lg" priority />
      <span className="title-4 text-text">ClipBoardSync</span>
    </span>
  );
}
