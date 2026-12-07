"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaUpwork } from "react-icons/fa6";

import { primaryNavigation } from "./navigation";

const socials = [
  { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com/in/ambreen-f-50070a62" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Ambreen110" },
  { label: "Upwork", icon: FaUpwork, href: "https://www.upwork.com/freelancers/ambreencrm" },
];

export default function Footer() {
  const pathname = usePathname();
  if (
    pathname === "/jamil" ||
    ["/ambreen", "/mustansar", "/adil", "/shahana"].some((route) =>
      pathname.startsWith(route),
    )
  ) {
    return null;
  }

  return (
    <footer className="border-t border-white/10 bg-[#0a1814] text-white">
      <div className="mx-auto max-w-[80rem] px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-11 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.85fr]">
          <div>
            <Link href="/" className="text-xl font-semibold tracking-[-0.03em]">
              AAYI <span className="text-[#d8b55b]">TECH</span>
            </Link>
            <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-white/65">
              CRM architecture, workflow automation, integrations, and custom
              web systems designed and built directly by Ambreen Fatima.
            </p>
            <div className="mt-6 flex gap-3" aria-label="Professional profiles">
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

          <nav aria-label="Footer navigation">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#d8b55b]">EXPLORE</p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {primaryNavigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" className="text-sm text-white/65 transition-colors hover:text-white">
                Contact
              </Link>
            </div>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#d8b55b]">CONTACT</p>
            <div className="mt-4 space-y-4 text-sm text-white/68">
              <Link
                href="mailto:ambreen@aayitech.com"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail size={16} aria-hidden="true" />
                ambreen@aayitech.com
              </Link>
              <p className="flex items-center gap-3">
                <MapPin size={16} aria-hidden="true" />
                Pakistan · Working globally
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AAYI TECH. All rights reserved.</p>
          <p>Privacy-conscious proof. Documented delivery. Clear ownership.</p>
        </div>
      </div>
    </footer>
  );
}
