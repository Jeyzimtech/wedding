import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import wedding1 from "@/assets/wedding-1.jpg";
import wedding2 from "@/assets/wedding-2.jpg";
import wedding3 from "@/assets/wedding-3.jpg";
import wedding4 from "@/assets/wedding-4.jpg";
import wedding5 from "@/assets/wedding-5.jpg";
import wedding6 from "@/assets/wedding-6.jpg";
import wedding7 from "@/assets/wedding-7.jpg";
import wedding8 from "@/assets/wedding-8.jpg";
import wedding9 from "@/assets/wedding-9.jpg";
import wedding10 from "@/assets/wedding-10.jpg";
import wedding11 from "@/assets/wedding-11.jpg";
import wedding12 from "@/assets/wedding-12.jpg";
import wedding13 from "@/assets/wedding-13.jpg";
import wedding14 from "@/assets/wedding-14.jpg";
import wedding15 from "@/assets/wedding-15.jpg";
import wedding16 from "@/assets/wedding-16.jpg";
import wedding17 from "@/assets/wedding-17.jpg";

const photos = [
  { id: 1, src: wedding1, alt: "Ephraim and Elizabeth exchanging vows" },
  { id: 2, src: wedding2, alt: "Happy couple sharing a joyful moment" },
  { id: 3, src: wedding3, alt: "Celebrating their union with smiles" },
  { id: 4, src: wedding4, alt: "Intimate moment between the newlyweds" },
  { id: 5, src: wedding5, alt: "Bride with her beautiful bridesmaids" },
  { id: 6, src: wedding6, alt: "Bridesmaids celebrating with the bride" },
  { id: 7, src: wedding7, alt: "Bride with her beloved family" },
  { id: 8, src: wedding8, alt: "Walking down the aisle together" },
  { id: 9, src: wedding9, alt: "Bride with her parents" },
  { id: 10, src: wedding10, alt: "The ceremony moment" },
  { id: 11, src: wedding11, alt: "Bride walking down the aisle" },
  { id: 12, src: wedding12, alt: "A beautiful ceremony moment" },
  { id: 13, src: wedding13, alt: "The couple at the altar" },
  { id: 14, src: wedding14, alt: "Exchanging their vows" },
  { id: 15, src: wedding15, alt: "Emotional moment at the wedding" },
  { id: 16, src: wedding16, alt: "Wedding party together" },
  { id: 17, src: wedding17, alt: "Celebrating with loved ones" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhoto(index);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const goToPrevious = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1);
    }
  };

  const goToNext = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(selectedPhoto === photos.length - 1 ? 0 : selectedPhoto + 1);
    }
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Our Special Day
          </h2>
          <p className="text-lg text-muted-foreground">
            Treasured moments from our celebration
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 animate-in fade-in zoom-in-95"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => openLightbox(index)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={selectedPhoto !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {selectedPhoto !== null && (
            <div className="relative flex items-center justify-center w-full h-full p-4">
              <button
                onClick={goToPrevious}
                className="absolute left-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <img
                src={photos[selectedPhoto].src}
                alt={photos[selectedPhoto].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />

              <button
                onClick={goToNext}
                className="absolute right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm">
                <p className="text-white text-sm">
                  {selectedPhoto + 1} / {photos.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PhotoGallery;
