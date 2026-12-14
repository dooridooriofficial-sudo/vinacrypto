"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

// 메인 메뉴. 지금 보고 있는 메뉴에 빨간 밑줄이 붙습니다.
// 정적 배포(trailingSlash)라 주소 끝의 "/" 를 떼고 비교합니다.
const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export default function Nav({ items }: { items: NavItem[] }) {
  const pathname = norm(usePathname() || "/");
  return (
    <nav className="nav" aria-label="Main">
      {items.map((it) => {
        const href = norm(it.href);
        const active = pathname === href || (href.split("/").length > 3 && pathname.startsWith(href));
        return (
          <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined}>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
