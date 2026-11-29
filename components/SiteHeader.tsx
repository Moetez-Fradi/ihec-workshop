"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  // The rating page stands on its own.
  if (usePathname() === "/rate") return null;

  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4">
      <Link href="/" className="font-bold tracking-tight">
        From Prompt <span className="text-mint">to Product</span>
      </Link>
      <Link href="/vote" className="btn !px-4 !py-1.5 text-sm">Live vote</Link>
    </header>
  );
}
