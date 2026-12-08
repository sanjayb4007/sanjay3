import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The Maeosan mark beside the name. Everything is sized in `em`, so the logo
 * scales with whatever font size it sits in.
 *
 * The mark is centred in whatever holds it. The name is all lowercase, so
 * it is lifted slightly to put its letters, not its line box, on that centre.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.38em] font-semibold leading-none tracking-[-0.03em] text-[#1C2A33]",
        className,
      )}
    >
      <Image
        src="/logo.png"
        alt=""
        width={64}
        height={64}
        priority
        className="h-[1.4em] w-[1.4em] shrink-0"
      />
      <span className="pb-[0.1em]">maeosan</span>
    </span>
  );
}
