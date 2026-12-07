"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaUpwork } from "react-icons/fa6";

const navLinks = [
  { label: "Systems", href: "/#system" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Private proof", href: "/#proof" },
  { label: "Process", href: "/#process" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com/in/ambreen-f-50070a62" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Ambreen110" },
  { label: "Upwork", icon: FaUpwork, href: "https://www.upwork.com/freelancers/ambreencrm" },
];

export default function Footer() {
  const pathname = usePathname();
  if (
    pathname === "/jamil" ||
    pathname.startsWith("/ambreen") ||
    pathname.startsWith("/mustansar") ||
    pathname.startsWith("/adil") ||
    pathname.startsWith("/shahana")
  ) return null;

  return (
    <footer className="border-t border-white/10 bg-[#06100e] text-white">
      <div className="mx-auto max-w-[90rem] px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.25fr_0.75fr_0.7fr]">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-[-0.04em]">
              AAYI <span className="text-[#f0c76d]">TECH</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
              Business automation, CRM architecture, n8n workflows,
              integrations, and custom Next.js experiences—designed and built
              end to end by Ambreen Fatima.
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
                    className="grid h-11 w-11 place-items-center rounded-lg border border-white/12 text-white/50 transition hover:border-[#7fffc4]/50 hover:text-[#7fffc4]"
                  >
                    <Icon size={17} />
                  </Link>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs tracking-[0.14em] text-[#7fffc4]">EXPLORE</p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm text-white/55 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#7fffc4]">CONTACT</p>
            <div className="mt-5 space-y-4 text-sm text-white/58">
              <Link href="mailto:ambreen@aayitech.com" className="flex items-center gap-3 transition hover:text-white">
                <Mail size={16} className="text-[#f0c76d]" />
                ambreen@aayitech.com
              </Link>
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-[#f0c76d]" />
                Pakistan · Working globally
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AAYI TECH. All rights reserved.</p>
          <p>Private-by-design systems. Clear ownership. Documented delivery.</p>
        </div>
      </div>
    </footer>
  );
}
