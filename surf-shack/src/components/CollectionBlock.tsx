import Image from "next/image";
import ProductCard from "./ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  primaryImage: string;
  secondaryImage: string;
}

interface CollectionBlockProps {
  title: string;
  description: string;
  backgroundImage: string;
  products: Product[];
  accentColor: "gold" | "sky" | "seafoam" | "cream";
}

const accentStyles = {
  gold: "bg-point-break-gold/20 border-point-break-gold/30",
  sky: "bg-polaroid-sky/20 border-polaroid-sky/30",
  seafoam: "bg-seafoam-glow/20 border-seafoam-glow/30",
  cream: "bg-coconut-cream/40 border-coconut-cream/50",
};

export default function CollectionBlock({ title, description, backgroundImage, products, accentColor }: CollectionBlockProps) {
  return (
    <section className={`py-16 px-6 ${accentStyles[accentColor]} border-y`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="lg:w-1/3">
            <div className="relative h-64 lg:h-full min-h-[300px] rounded-[20px] overflow-hidden">
              <Image
                src={backgroundImage}
                alt={title}
                fill
                className="object-cover sun-drenched"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="font-[var(--font-pacifico)] text-4xl md:text-5xl text-white drop-shadow-lg mb-2">
                  {title}
                </h2>
                <p className="text-white/90 text-lg">
                  {description}
                </p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  primaryImage={product.primaryImage}
                  secondaryImage={product.secondaryImage}
                  collection={title}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <a 
            href={`#${title.toLowerCase().replace(/\s+/g, '-')}`}
            className="inline-block glass text-foreground px-8 py-3 rounded-[20px] font-semibold hover:bg-point-break-gold/30 transition-colors"
          >
            Shop All {title}
          </a>
        </div>
      </div>
    </section>
  );
}
