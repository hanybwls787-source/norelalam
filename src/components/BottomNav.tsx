"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Video, BookHeart, BookOpen, Baby } from "lucide-react";
import { motion } from "framer-motion";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/videos", label: "وعظات", icon: Video },
    { href: "/kids", label: "أطفال", icon: Baby },
    { href: "/poems", label: "أشعار", icon: BookHeart },
    { href: "/verses", label: "آيات", icon: BookOpen },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-md bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-safe z-50 rounded-t-2xl shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
      <nav className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              href={item.href} 
              key={item.href}
              className={`relative flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? "text-primary-600 dark:text-primary-400" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="bubble"
                  className="absolute inset-0 bg-primary-50 dark:bg-slate-800 rounded-full mx-3 my-1"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </span>
              <span className="text-[10px] font-bold relative z-10">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
