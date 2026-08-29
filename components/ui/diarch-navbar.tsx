"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BadgeCheck,
  Globe,
  Info,
  Mail,
  Package,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: "About", href: "/about", icon: Info },
  { label: "Products", href: "/products", icon: Package },
  { label: "Markets", href: "/markets", icon: Globe },
  { label: "Quality", href: "/quality", icon: BadgeCheck },
  { label: "Contact", href: "/contact", icon: Mail },
];

const SPOT = "#14532d";

/* Global navbar. Tubelight active indicator. Hides on scroll down, reveals on scroll up. */
const DiarchNavbar = () => {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // ignore tiny jitters; keep shown near the very top
    if (latest <= 40) {
      setHidden(false);
    } else if (latest > previous) {
      setHidden(true);
    } else if (previous - latest > 4) {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: hidden ? "-120%" : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-1/2 top-0 z-50 -translate-x-1/2 pt-3 sm:pt-4"
    >
      <div className="flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-1 py-1 shadow-lg ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150 sm:gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-6 sm:text-sm",
                isActive ? "text-[#171717]" : "text-[#171717]/60 hover:text-[#171717]",
              )}
            >
              <span className="hidden md:inline">{item.label}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.25} aria-hidden="true" />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-white/15"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div
                    className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full"
                    style={{ backgroundColor: SPOT }}
                  />
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
};

export { DiarchNavbar };
