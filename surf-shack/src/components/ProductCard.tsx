"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductCardProps {
  name: string;
  price: number;
  primaryImage: string;
  secondaryImage: string;
  collection: string;
}

export default function ProductCard({ name, price, primaryImage, secondaryImage, collection }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="glass-card rounded-[20px] overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[20px]">
        <Image
          src={primaryImage}
          alt={name}
          fill
          className={`object-cover product-card-image ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />
        <Image
          src={secondaryImage}
          alt={`${name} lifestyle`}
          fill
          className={`object-cover product-card-image ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute top-3 left-3">
          <span className="glass px-3 py-1 rounded-full text-xs font-medium text-foreground">
            {collection}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-lg mb-1 truncate">{name}</h3>
        <p className="text-foreground/70 font-medium">${price.toFixed(2)}</p>
        <button className="w-full mt-3 bg-point-break-gold text-foreground py-3 rounded-[20px] font-semibold hover:bg-seafoam-glow transition-colors">
          Add to Tote
        </button>
      </div>
    </div>
  );
}
