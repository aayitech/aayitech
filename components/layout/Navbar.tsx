"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sparkles, Sun } from "lucide-react";

import { useTheme } from "@/components/providers/ThemeProvider";
import MobileMenu from "./MobileMenu";

const navItems = [
  { name: "Systems", href: "/#system" },
  { name: "Expertise", href: "/#expertise" },
  { name: "Private proof", href: "/#proof" },
  { name: "Process", href: "/#process" },
  { name: "About", href: "/#about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === "dark";

  if (
    pathname === "/jamil" ||
    pathname.startsWith("/ambreen") ||
    pathname.startsWith("/mustansar") ||
    pathname.startsWith("/adil") ||
    pathname.startsWith("/shahana")
  ) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07110f]/92 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="AAYI TECH home">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-lg border border-white/10 bg-[#101a18]">
              <Image
                src="/logo1.png"
                alt=""
                width={44}
                height={44}
                style={{ width: 44, height: 44 }}
                className="object-contain"
              />
            </span>
            <span>
              <span className="block text-[1.05rem] font-bold tracking-[-0.03em]">
                AAYI <span className="text-[#f0c76d]">TECH</span>
              </span>
              <span className="mt-0.5 hidden text-xs font-medium uppercase tracking-[0.14em] text-white/50 sm:block">
                Automation · CRM · Connected systems
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-white/62 transition-colors hover:text-[#7fffc4]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/12 bg-white/5 text-white/70 transition hover:border-[#7fffc4]/50 hover:text-[#7fffc4]"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/contact"
              className="hidden min-h-10 items-center gap-2 rounded-lg bg-[#7fffc4] px-4 text-sm font-bold text-[#07110f] transition hover:-translate-y-0.5 hover:bg-[#a5ffd5] sm:flex"
            >
              <Sparkles className="h-4 w-4" />
              Get a blueprint
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/12 bg-white/5 text-white transition hover:border-[#7fffc4]/50 hover:text-[#7fffc4] xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
