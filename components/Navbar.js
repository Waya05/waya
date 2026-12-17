"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/data/navLinks";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  const isActive = (href) =>
    href.startsWith("/#")
      ? pathname === "/" && activeHash === href.slice(1)
      : pathname === href && !activeHash;

  const linkClass = (href) =>
    `block rounded-full px-3 py-2 text-sm font-semibold transition ${
      isActive(href)
        ? "bg-[#fde8ef] text-[#b85a7b] dark:bg-[#44343b] dark:text-[#ffc3d4]"
        : "text-[#6d5d64] hover:text-[#b85a7b] dark:text-[#d8cbd1] dark:hover:text-[#ffc3d4]"
    }`;

  const handleNavClick = (href) => {
    setActiveHash(href.startsWith("/#") ? href.slice(1) : "");
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-30 border-b border-[#f2dde5] bg-[#fffafd]/95 backdrop-blur dark:border-[#4a3941] dark:bg-[#241d21]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-[#dc6c91]">
          <span className="grid h-8 w-8 place-items-center rounded-lg border-2 border-[#dc6c91] text-sm">W</span>
          waya
        </Link>

        {/* Desktop menu: hidden below the md breakpoint */}
        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={linkClass(link.href)}
                aria-current={isActive(link.href) ? "location" : undefined}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Hamburger button: visible only on small screens */}
        <button
          className="rounded-full border border-[#dba5b7] px-3 py-2 text-sm font-bold text-[#a94f70] md:hidden dark:border-[#725762]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="space-y-1 px-4 pb-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={linkClass(link.href)}
                aria-current={isActive(link.href) ? "location" : undefined}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <ThemeToggle />
          </li>
        </ul>
      )}
    </nav>
  );
}
