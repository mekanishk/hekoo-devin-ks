import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-polaroid-sky/30 py-16 px-6 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="font-[var(--font-pacifico)] text-4xl text-foreground mb-4">
              Surf Shack
            </h3>
            <p className="text-foreground/70 max-w-md mb-6">
              Born from salty air and golden sunsets. We create hoodies for the girls who chase waves, 
              collect seashells, and live for those endless summer vibes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="glass p-3 rounded-full hover:bg-point-break-gold/30 transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="glass p-3 rounded-full hover:bg-point-break-gold/30 transition-colors" aria-label="TikTok">
                <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
              <a href="#" className="glass p-3 rounded-full hover:bg-point-break-gold/30 transition-colors" aria-label="Pinterest">
                <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0a12 12 0 00-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.26 3.78-5.52 0-2.89-2.08-4.9-5.04-4.9-3.43 0-5.45 2.58-5.45 5.24 0 1.04.4 2.15.9 2.76.1.12.11.22.08.34l-.34 1.36c-.05.22-.18.27-.41.16-1.54-.72-2.5-2.96-2.5-4.76 0-3.88 2.82-7.44 8.13-7.44 4.27 0 7.59 3.04 7.59 7.11 0 4.24-2.67 7.65-6.39 7.65-1.25 0-2.42-.65-2.82-1.42l-.77 2.93c-.28 1.07-1.03 2.42-1.54 3.24A12 12 0 1012 0z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Point Break Gold</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Polaroid Skies</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Vintage Van Life</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Sea Glass Glow</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Vibes</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Surf Diary</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Our Shack</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Size Guide</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-point-break-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">
            2026 Surf Shack. Made with salty air and sunshine.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-foreground/60 hover:text-point-break-gold transition-colors">Privacy</Link>
            <Link href="#" className="text-foreground/60 hover:text-point-break-gold transition-colors">Terms</Link>
            <Link href="#" className="text-foreground/60 hover:text-point-break-gold transition-colors">Shipping</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
