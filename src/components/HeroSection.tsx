'use client'

import Image from 'next/image';
import { Hero } from '@/types/hero';

interface HeroSectionProps {
  data: Hero;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const fontClass = data.style?.font ? `font-${data.style.font}` : 'font-sora';

  return (
    <section 
      className={`relative w-full min-h-screen ${fontClass}`}
      style={{
        backgroundColor: data.style?.backgroundColor?.hex || '#ffffff',
        color: data.style?.textColor?.hex || '#000000'
      }}
    >
      <div className="container mx-auto px-4 py-12">
        {data.logo && (
          <div className="relative w-full max-w-md mx-auto mb-8">
            <Image 
              src={data.logo.asset.url}
              alt="Flip Piece Logo"
              width={400}
              height={100}
              priority
              className="w-full h-auto"
            />
          </div>
        )}
        
        {data.gif && (
          <div className="relative w-full mt-8">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full max-w-4xl mx-auto"
            >
              <source src={data.gif.asset.url} type="video/mp4" />
            </video>
          </div>
        )}
      </div>
    </section>
  );
}