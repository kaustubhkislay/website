"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

export default function WritingLayout({ children }: { children: ReactNode }) {
  const onIndex = useSelectedLayoutSegment() === null;

  return (
    <>
      <nav aria-label="Writing navigation" className="writing-navigation mx-auto max-w-[720px] px-6 pt-16">
        <Link
          href={onIndex ? "/" : "/writing"}
          aria-label={onIndex ? "Back to home" : "Back to Writing"}
          className="flex min-h-8 w-fit items-center text-sm text-accent underline underline-offset-2 hover:text-accent-hover"
        >
          &lt;back
        </Link>
      </nav>
      {children}
    </>
  );
}
