import WeddingHero from "@/components/WeddingHero";
import CelebrationMessage from "@/components/CelebrationMessage";
import PhotoGallery from "@/components/PhotoGallery";
import WeddingVideo from "@/components/WeddingVideo";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <WeddingHero />
      <CelebrationMessage />
      <WeddingVideo />
      <PhotoGallery />
      
      <footer className="bg-gradient-to-t from-secondary/30 to-background py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Heart className="w-8 h-8 mx-auto mb-4 text-primary" fill="currentColor" />
          <p className="text-muted-foreground text-sm mb-2">
            Forever begins with you
          </p>
          <p className="text-muted-foreground text-xs">
            © 2025 Ephraim & Elizabeth Mazarure
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
