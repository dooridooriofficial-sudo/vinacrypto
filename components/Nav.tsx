"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export type NavItem = { href: string; label: string };

// 메인 메뉴. 지금 보고 있는 메뉴에 파란 밑줄이 붙습니다.
export default function Nav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const category = (useSearchParams().get("category") ?? "").toLowerCase();
  const here = category ? `${pathname}?category=${category}` : pathname;
  return (
    <nav className="nav" aria-label="Main">
      {items.map((it) => (
        <Link key={it.href} href={it.href} aria-current={it.href === here ? "page" : undefined}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
