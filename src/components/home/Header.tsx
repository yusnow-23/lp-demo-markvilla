"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md py-4 shadow-sm"
          : "bg-transparent py-6",
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="z-50">
          <h1
            className={cn(
              "text-2xl font-bold tracking-widest transition-colors",
              isScrolled || isMobileMenuOpen ? "text-charcoal" : "text-white",
            )}
          >
            MARK VILLA
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {["Concept", "Rooms", "Dining", "Access"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className={cn(
                "text-sm tracking-widest hover:text-gold transition-colors",
                isScrolled ? "text-charcoal" : "text-white/90",
              )}
            >
              {item.toUpperCase()}
            </Link>
          ))}
          <Link
            href="#reservation"
            className="bg-gold text-white px-8 py-3 text-sm tracking-widest hover:bg-gold/80 transition-all shadow-lg"
          >
            RESERVE
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="text-charcoal" />
          ) : (
            <Menu className={isScrolled ? "text-charcoal" : "text-white"} />
          )}
        </button>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8">
            {["Concept", "Rooms", "Dining", "Access"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-2xl text-charcoal tracking-widest font-light"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
