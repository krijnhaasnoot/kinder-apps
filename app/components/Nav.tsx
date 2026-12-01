"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/kinder", label: "Kinder" },
  { href: "/baby-monitor", label: "Baby Monitor" },
  { href: "/moment", label: "Moment" },
  { href: "/birthflow", label: "Birthflow" },
  { href: "/petnames", label: "Petnames" },
  { href: "https://mountainpack.vercel.app/", label: "Mountain Pack" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={styles.navInner}>
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.pill} ${isActive ? styles.pillActive : styles.pillInactive}`}
              aria-current={isActive ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
