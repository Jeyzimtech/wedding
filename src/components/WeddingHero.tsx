import { Heart } from "lucide-react";
import heroImage from "@/assets/wedding-1.jpg";

const WeddingHero = () => {
  return (
    <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
        }}
      />
      
      <div className="relative z-10 text-center px-4 py-12 md:py-20">
        <div className="mb-8 animate-in fade-in duration-1000">
          <Heart className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-6 text-white drop-shadow-lg" fill="white" />
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-4 drop-shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          Ephraim & Elizabeth
        </h1>
        
        <div className="text-xl md:text-2xl lg:text-3xl font-light text-white/95 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          Mazarure
        </div>
        
        <div className="inline-block px-8 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <p className="text-lg md:text-xl text-white font-light tracking-wide">
            October 25, 2025
          </p>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default WeddingHero;
