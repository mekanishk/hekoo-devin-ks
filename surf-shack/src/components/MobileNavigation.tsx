"use client";

import Link from "next/link";

export default function MobileNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass md:hidden safe-area-bottom">
      <div className="flex items-center justify-around py-3 px-2">
        <Link 
          href="/" 
          className="flex flex-col items-center gap-1 p-2 rounded-[16px] hover:bg-point-break-gold/20 transition-colors min-w-[64px]"
        >
          <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-xs font-medium text-foreground">Home</span>
        </Link>
        
        <Link 
          href="#collections" 
          className="flex flex-col items-center gap-1 p-2 rounded-[16px] hover:bg-point-break-gold/20 transition-colors min-w-[64px]"
        >
          <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span className="text-xs font-medium text-foreground">Shop</span>
        </Link>
        
        <Link 
          href="#cart" 
          className="flex flex-col items-center gap-1 p-2 rounded-[16px] bg-point-break-gold hover:bg-seafoam-glow transition-colors min-w-[64px] -mt-4 shadow-lg"
        >
          <svg className="w-7 h-7 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span className="text-xs font-semibold text-foreground">Tote</span>
        </Link>
        
        <Link 
          href="#blog" 
          className="flex flex-col items-center gap-1 p-2 rounded-[16px] hover:bg-point-break-gold/20 transition-colors min-w-[64px]"
        >
          <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span className="text-xs font-medium text-foreground">Diary</span>
        </Link>
        
        <Link 
          href="#about" 
          className="flex flex-col items-center gap-1 p-2 rounded-[16px] hover:bg-point-break-gold/20 transition-colors min-w-[64px]"
        >
          <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-medium text-foreground">About</span>
        </Link>
      </div>
    </nav>
  );
}
