"use client";

import { usePathname } from "next/navigation";
import { joinHref } from "@/lib/nav";
import { onJoinClick } from "@/lib/join";

/** A "Join the waitlist" link that always lands on a waitlist form. */
export function JoinLink({ onClick, ...rest }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const href = joinHref(usePathname());
  return (
    <a
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        onJoinClick(e);
      }}
    />
  );
}
