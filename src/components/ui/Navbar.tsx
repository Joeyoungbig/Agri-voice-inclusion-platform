"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, BookOpen, TrendingUp, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const links = [
    { href: "/learn", label: "Learn", icon: <BookOpen className="w-5 h-5" /> },
    { href: "/record", label: "Record Activity", icon: <Sprout className="w-5 h-5" /> },
    { href: "/score", label: "My Score", icon: <TrendingUp className="w-5 h-5" /> },
    { href: "/dashboard", label: "NGO Dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex shrink-0 items-center gap-2 hover:opacity-80 transition-opacity">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="font-extrabold text-xl tracking-tight text-gray-900 hidden sm:block">AgriVoice</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname?.startsWith(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            
            {/* Language Selector Desktop */}
            <div className="pl-4 ml-4 border-l border-gray-200 flex items-center">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-transparent text-sm font-bold text-gray-600 outline-none cursor-pointer hover:text-primary transition-colors focus:ring-0"
              >
                <option value="en-US">EN (US)</option>
                <option value="en-NG">EN (NG)</option>
                <option value="ha-NG">Hausa</option>
                <option value="ig-NG">Igbo</option>
                <option value="yo-NG">Yoruba</option>
                <option value="fr-FR">Français</option>
              </select>
            </div>
            
            <div className="flex items-center gap-3 pl-4 ml-4">
               <Link href="/login" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors">Log in</Link>
               <Link href="/signup" className="text-sm font-bold bg-primary text-white px-4 py-2 rounded-full shadow-sm hover:shadow active:scale-95 transition-all">Sign Up</Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-md text-base font-bold ${
                  pathname?.startsWith(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            <div className="mt-4 px-3 py-2">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2 block">Select Language</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-lg p-3 outline-none font-bold"
              >
                <option value="en-US">English (US)</option>
                <option value="en-NG">English (Nigeria)</option>
                <option value="ha-NG">Hausa</option>
                <option value="ig-NG">Igbo</option>
                <option value="yo-NG">Yoruba</option>
                <option value="fr-FR">Français</option>
              </select>
            </div>
            <div className="mt-2 px-3 pb-3 flex flex-col gap-2">
               <Link href="/login" className="w-full text-center text-sm font-bold text-gray-600 border border-gray-200 py-3 rounded-xl">Log in</Link>
               <Link href="/signup" className="w-full text-center text-sm font-bold bg-primary text-white py-3 rounded-xl">Sign Up</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
