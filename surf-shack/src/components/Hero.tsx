import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      <div className="absolute inset-0 sun-drenched">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Coastal beach sunset"
          fill
          className="object-cover"
          priority
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-coconut-cream/30 via-transparent to-coconut-cream/80" />
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <h1 className="font-[var(--font-pacifico)] text-6xl md:text-8xl lg:text-9xl text-foreground drop-shadow-lg mb-6">
          Surf Shack
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mb-8 font-medium">
          Sun-kissed hoodies for the coastal soul. Vintage vibes, modern comfort.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#collections" 
            className="bg-point-break-gold text-foreground px-8 py-4 rounded-[20px] text-lg font-semibold hover:bg-seafoam-glow transition-all hover:scale-105 shadow-lg"
          >
            Catch the Wave
          </a>
          <a 
            href="#about" 
            className="glass text-foreground px-8 py-4 rounded-[20px] text-lg font-semibold hover:bg-polaroid-sky/50 transition-all hover:scale-105"
          >
            Our Story
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
