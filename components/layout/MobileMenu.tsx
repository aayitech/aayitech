"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { FaGithub, FaLinkedin, FaUpwork } from "react-icons/fa6";

import { isActiveNavigationPath, primaryNavigation } from "./navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const socials = [
  { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com/in/ambreen-f-50070a62" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Ambreen110" },
  { label: "Upwork", icon: FaUpwork, href: "https://www.upwork.com/freelancers/ambreencrm" },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-sm lg:hidden"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-[#0c1b17] p-6 text-white"
      >
        <div className="flex items-center justify-between border-b border-white/12 pb-5">
          <Link href="/" onClick={onClose} className="text-lg font-semibold tracking-[-0.025em]">
            AAYI <span className="text-[#d8b55b]">TECH</span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="grid h-10 w-10 place-items-center rounded-md border border-white/18 text-white/80 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b55b]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center" aria-label="Mobile navigation">
          {primaryNavigation.map((item) => {
            const active = isActiveNavigationPath(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`border-b border-white/10 py-4 text-xl font-medium tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#d8b55b] ${
                  active ? "text-[#e3c976]" : "text-white/78 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          onClick={onClose}
          className="flex min-h-12 items-center justify-center rounded-md bg-[#d8b55b] px-5 text-sm font-semibold text-[#0c1b17] transition-colors hover:bg-[#ead184] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Start a project
        </Link>

        <div className="mt-5 flex items-center gap-3" aria-label="Professional profiles">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/15 text-white/60 transition-colors hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b55b]"
              >
                <Icon size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
