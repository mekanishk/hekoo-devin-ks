"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-[var(--font-pacifico)] text-3xl text-foreground hover:text-point-break-gold transition-colors">
            Surf Shack
          </Link>
          
          <div className="flex items-center gap-8">
            <Link 
              href="#collections" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
            >
              The Collections
            </Link>
            <Link 
              href="#blog" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
            >
              Surf Diary
            </Link>
            <Link 
              href="#about" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
            >
              Our Shack
            </Link>
            <button className="bg-point-break-gold text-foreground px-6 py-2 rounded-[20px] font-medium hover:bg-seafoam-glow transition-colors">
              Join the Shack
            </button>
          </div>
        </div>
      </nav>

      <nav className="fixed top-0 left-0 right-0 z-50 glass px-4 py-3 md:hidden">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-[var(--font-pacifico)] text-2xl text-foreground">
            Surf Shack
          </Link>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="mt-4 pb-4 flex flex-col gap-4">
            <Link 
              href="#collections" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              The Collections
            </Link>
            <Link 
              href="#blog" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Surf Diary
            </Link>
            <Link 
              href="#about" 
              className="text-foreground hover:text-point-break-gold transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Our Shack
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
