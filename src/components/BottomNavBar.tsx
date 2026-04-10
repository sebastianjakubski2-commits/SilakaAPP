"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: "home", label: "HOME" },
    { href: "/plan", icon: "calendar_month", label: "PLAN" },
    { href: "/move", icon: "fitness_center", label: "MOVE", fillIcon: true },
    { href: "/stats", icon: "monitoring", label: "STATS" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-2xl flex justify-around items-center px-4 pt-2 pb-6 rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex flex-col items-center justify-center active:scale-90 transition-all duration-200",
              isActive
                ? "text-[#D4FF00] bg-[#D4FF00]/10 rounded-full px-4 py-1"
                : "text-zinc-500 hover:text-[#D4FF00]"
            )}
          >
            <span
              className="material-symbols-outlined"
              style={item.fillIcon && isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className="font-['Lexend'] text-[10px] font-medium tracking-widest uppercase mt-0.5">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
