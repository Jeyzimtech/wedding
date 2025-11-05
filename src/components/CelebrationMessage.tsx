import { Separator } from "@/components/ui/separator";

const CelebrationMessage = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            A Celebration of Love
          </h2>
          <Separator className="w-24 mx-auto bg-primary" />
        </div>
        
        <div className="prose prose-lg md:prose-xl max-w-none text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          <p className="text-muted-foreground leading-relaxed mb-6">
            We are thrilled to announce the union of Ephraim and Elizabeth Mazarure. 
            On this beautiful day, surrounded by our cherished family and friends, 
            we have come together to celebrate our love and commitment to one another.
          </p>
          
          <p className="text-muted-foreground leading-relaxed mb-6">
            We want to extend our heartfelt gratitude to everyone who has joined us 
            on this special occasion. Your love and support mean the world to us, 
            and we are grateful for the memories we have created together.
          </p>
          
          <p className="text-muted-foreground leading-relaxed mb-8">
            As we embark on this new journey as husband and wife, we look forward 
            to creating a lifetime of happiness and cherished moments. Thank you 
            for being a part of our story.
          </p>
          
          <p className="text-primary font-semibold text-xl md:text-2xl italic">
            With love,<br />
            Ephraim and Elizabeth Mazarure
          </p>
        </div>
      </div>
    </section>
  );
};

export default CelebrationMessage;
