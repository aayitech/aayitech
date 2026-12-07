"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaUpwork } from "react-icons/fa6";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const navLinks = [
  { label: "Systems", href: "/#system" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Private proof", href: "/#proof" },
  { label: "Process", href: "/#process" },
  { label: "About Ambreen", href: "/#about" },
  { label: "All services", href: "/services" },
];

const socials = [
  { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com/in/ambreen-f-50070a62" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Ambreen110" },
  { label: "Upwork", icon: FaUpwork, href: "https://www.upwork.com/freelancers/ambreencrm" },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 270, damping: 30 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#07110f] p-6 text-white sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <Link href="/" onClick={onClose} className="text-xl font-bold tracking-tight">
                AAYI <span className="text-[#f0c76d]">TECH</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-white/75 transition hover:border-[#7fffc4]/60 hover:text-[#7fffc4]"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1" aria-label="Mobile navigation links">
              {navLinks.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center gap-4 border-b border-white/8 py-4 text-2xl font-semibold tracking-[-0.035em] text-white/88 transition hover:text-[#7fffc4]"
                >
                  <span className="font-mono text-xs text-white/35">0{index + 1}</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact"
              onClick={onClose}
              className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#7fffc4] px-6 font-bold text-[#07110f] transition hover:bg-[#a5ffd5]"
            >
              <Sparkles size={18} />
              Get your automation blueprint
            </Link>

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
                    className="grid h-11 w-11 place-items-center rounded-lg border border-white/12 text-white/55 transition hover:border-[#7fffc4]/55 hover:text-[#7fffc4]"
                  >
                    <Icon size={17} />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
