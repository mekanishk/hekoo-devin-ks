import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CollectionBlock from "@/components/CollectionBlock";
import MobileNavigation from "@/components/MobileNavigation";
import Footer from "@/components/Footer";

const pointBreakGoldProducts = [
  {
    id: 1,
    name: "Sunset Glow Hoodie",
    price: 68.00,
    primaryImage: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    id: 2,
    name: "Golden Hour Pullover",
    price: 72.00,
    primaryImage: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
  },
  {
    id: 3,
    name: "Mustard Wave Zip-Up",
    price: 78.00,
    primaryImage: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600&q=80",
  },
];

const polaroidSkiesProducts = [
  {
    id: 4,
    name: "Faded Blue Dreams",
    price: 65.00,
    primaryImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80",
  },
  {
    id: 5,
    name: "Pastel Pink Cloud",
    price: 68.00,
    primaryImage: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
  },
  {
    id: 6,
    name: "Washed Sky Comfort",
    price: 70.00,
    primaryImage: "https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=600&q=80",
  },
];

const vintageVanLifeProducts = [
  {
    id: 7,
    name: "Retro Road Trip",
    price: 75.00,
    primaryImage: "https://images.unsplash.com/photo-1542060748-10c28b62716f?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80",
  },
  {
    id: 8,
    name: "Oversized Wanderer",
    price: 82.00,
    primaryImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=80",
  },
  {
    id: 9,
    name: "70s Surf Script",
    price: 72.00,
    primaryImage: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1504681869696-d977211a5f4c?w=600&q=80",
  },
];

const seaGlassGlowProducts = [
  {
    id: 10,
    name: "Mint Tide Hoodie",
    price: 68.00,
    primaryImage: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&q=80",
  },
  {
    id: 11,
    name: "Aqua Translucent",
    price: 74.00,
    primaryImage: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=600&q=80",
  },
  {
    id: 12,
    name: "Ocean Mist Pullover",
    price: 70.00,
    primaryImage: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&q=80",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-coconut-cream">
      <Navigation />
      <Hero />
      
      <main id="collections" className="pt-8">
        <div className="text-center py-12 px-6">
          <h2 className="font-[var(--font-pacifico)] text-4xl md:text-5xl text-foreground mb-4">
            The Collections
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Four vibes, endless possibilities. Find your perfect coastal companion.
          </p>
        </div>
        
        <CollectionBlock
          title="Point Break Gold"
          description="Sunset oranges and mustard yellows for golden hour girls"
          backgroundImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
          products={pointBreakGoldProducts}
          accentColor="gold"
        />
        
        <CollectionBlock
          title="Polaroid Skies"
          description="Faded pastels that feel like a vintage memory"
          backgroundImage="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80"
          products={polaroidSkiesProducts}
          accentColor="sky"
        />
        
        <CollectionBlock
          title="Vintage Van Life"
          description="Retro typography and oversized comfort for the free spirit"
          backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
          products={vintageVanLifeProducts}
          accentColor="cream"
        />
        
        <CollectionBlock
          title="Sea Glass Glow"
          description="Mint and watery translucent tones from the ocean floor"
          backgroundImage="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80"
          products={seaGlassGlowProducts}
          accentColor="seafoam"
        />
      </main>
      
      <section id="blog" className="py-16 px-6 bg-seafoam-glow/20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-[var(--font-pacifico)] text-4xl md:text-5xl text-foreground mb-4">
            Surf Diary
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto mb-8">
            Stories from the shore, styling tips, and coastal inspiration.
          </p>
          <a 
            href="#" 
            className="inline-block bg-point-break-gold text-foreground px-8 py-4 rounded-[20px] font-semibold hover:bg-seafoam-glow transition-colors"
          >
            Read the Diary
          </a>
        </div>
      </section>
      
      <section id="about" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card rounded-[20px] p-8 md:p-12 text-center">
            <h2 className="font-[var(--font-pacifico)] text-4xl md:text-5xl text-foreground mb-6">
              Our Shack
            </h2>
            <p className="text-foreground/80 text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
              Surf Shack was born from sandy toes and salty hair. We believe every girl deserves 
              to feel like she is living her best coastal life, whether she is catching waves at dawn 
              or grabbing smoothies with friends. Our hoodies are designed for comfort, style, and 
              that effortless beach-girl energy.
            </p>
            <a 
              href="#" 
              className="inline-block glass text-foreground px-8 py-4 rounded-[20px] font-semibold hover:bg-point-break-gold/30 transition-colors"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
      <MobileNavigation />
    </div>
  );
}
