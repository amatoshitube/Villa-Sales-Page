import { useState } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { motion } from "framer-motion";

// Images
import img1 from "@assets/1_realistica_1767635457571.png";
import img2 from "@assets/2_realistica_1767633395444.png";
import img3 from "@assets/3_realistica_1767635457572.png";
import img4 from "@assets/4_realistica_1767635457573.jpg";
import img5 from "@assets/5_realistica_1767633395446.jpg";
import img6 from "@assets/6_realistica_1767633395448.png";
import img7 from "@assets/7_realistica_1767633395449.png";
import img8 from "@assets/8_realistica_1767633395450.png";
import img9 from "@assets/9_realistica_1767635457574.png";
import img10 from "@assets/10_realistica_1767633395452.png";
import img11 from "@assets/11_realistica_1767635457575.png";
import img12 from "@assets/12_realistica_1767633395454.png";
import img13 from "@assets/13_realistica_1767635457575.png";
import img14 from "@assets/14_realistica_1767633395455.png";
import img15 from "@assets/15_realistica_1767635457576.png";
import img16 from "@assets/16_realistica_1767633395458.png";
import img17 from "@assets/17_realistica_1767633395459.png";
import groundFloorPlan from "@assets/image_1766224338258.png";
import firstFloorPlan from "@assets/image_1766224348470.png";

export default function AvailableVillas() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, 
    img10, img11, img12, img13, img14, img15, img16, img17
  ];

  const handleHotspotClick = (index: number) => {
    setCurrentImageIndex(index);
    document.getElementById("gallery-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <Layout>
      <div className="pt-24 pb-12 bg-background">
        <div className="container mx-auto px-8 md:px-12 lg:px-20">
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-serif mb-6">Available Villas</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our exclusive ocean-view villas. Meticulously designed for privacy, luxury, and seamless indoor-outdoor living.
            </p>
          </div>

          {/* Master Plan Section Placeholder */}
          <div className="mb-24">
            <h2 className="text-3xl font-serif mb-8 text-center">Master Plan</h2>
            <div className="w-full h-[500px] bg-muted/30 rounded-lg border border-border flex items-center justify-center relative overflow-hidden group">
               {/* Using aerial view as placeholder for master plan if available, or just text for now */}
               <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                 <p className="text-lg">Master Plan Visualization</p>
               </div>
               {/* If we had a master plan image, it would go here */}
            </div>
            <p className="text-center text-muted-foreground mt-4 italic">
              Site layout showing the 2 remaining ocean-view villas positions.
            </p>
          </div>

          {/* Gallery Section */}
          <div id="gallery-section" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl font-serif mb-8">Visual Gallery</h2>
            
            {/* Main Large Image with Ambient Blur Background */}
            <div className="relative group overflow-hidden rounded-lg shadow-2xl mb-6 max-w-5xl mx-auto aspect-video bg-neutral-900 flex items-center justify-center">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full flex items-center justify-center"
              >
                {/* Blurred background layer */}
                <div 
                  className="absolute inset-0 z-0 scale-125 blur-3xl opacity-60 brightness-75"
                  style={{
                    backgroundImage: `url(${galleryImages[currentImageIndex]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(50px)'
                  }}
                />

                <img 
                  src={galleryImages[currentImageIndex]} 
                  alt={`Villa Gallery Main`}
                  className="relative z-10 max-w-full max-h-[70vh] w-auto h-auto object-contain shadow-2xl"
                />
              </motion.div>

              {/* Navigation Arrows */}
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="w-8 h-8" strokeWidth={1.5} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
                data-testid="button-next-image"
              >
                <ChevronRight className="w-8 h-8" strokeWidth={1.5} />
              </button>
            </div>

            {/* Grid Thumbnails */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative overflow-hidden rounded-md transition-all duration-300 aspect-square ${
                    currentImageIndex === index 
                      ? "ring-2 ring-primary ring-offset-2 opacity-100" 
                      : "opacity-70 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Floor Plans Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-serif mb-8">Floor Plans</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="bg-white p-4 border border-border shadow-sm rounded-lg h-[400px] flex items-center justify-center overflow-hidden relative">
                  <img 
                    src={groundFloorPlan} 
                    alt="Ground Floor Plan" 
                    className="max-w-full max-h-full object-contain"
                  />
                  {/* Desktop Hotspots - Ground Floor */}
                  {/* Dining Room (Index 0) */}
                  <div 
                    className="hidden md:block absolute top-[40%] left-[30%] w-4 h-4 bg-primary rounded-full cursor-pointer animate-pulse hover:scale-125 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-white"
                    onClick={() => handleHotspotClick(0)}
                    title="View Dining Area"
                  />
                  {/* Living Room (Index 1) */}
                  <div 
                    className="hidden md:block absolute top-[55%] left-[30%] w-4 h-4 bg-primary rounded-full cursor-pointer animate-pulse hover:scale-125 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-white"
                    onClick={() => handleHotspotClick(1)}
                    title="View Living Area"
                  />
                  {/* Pool Terrace (Index 8) */}
                  <div 
                    className="hidden md:block absolute top-[50%] left-[60%] w-4 h-4 bg-primary rounded-full cursor-pointer animate-pulse hover:scale-125 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-white"
                    onClick={() => handleHotspotClick(8)}
                    title="View Pool Terrace"
                  />
                </div>
                <h3 className="text-xl font-bold text-center">Ground Floor</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Click on the highlighted areas to view photos.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 border border-border shadow-sm rounded-lg h-[400px] flex items-center justify-center overflow-hidden relative">
                  <img 
                    src={firstFloorPlan} 
                    alt="First Floor Plan" 
                    className="max-w-full max-h-full object-contain"
                  />
                   {/* Desktop Hotspots - First Floor */}
                  {/* Master Bedroom (Index 10) */}
                  <div 
                    className="hidden md:block absolute top-[45%] left-[45%] w-4 h-4 bg-primary rounded-full cursor-pointer animate-pulse hover:scale-125 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-white"
                    onClick={() => handleHotspotClick(10)}
                    title="View Master Bedroom"
                  />
                   {/* Bathroom (Index 12) */}
                   <div 
                    className="hidden md:block absolute top-[30%] left-[60%] w-4 h-4 bg-primary rounded-full cursor-pointer animate-pulse hover:scale-125 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-white"
                    onClick={() => handleHotspotClick(12)}
                    title="View Bathroom"
                  />
                </div>
                <h3 className="text-xl font-bold text-center">First Floor</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Click on the highlighted areas to view photos.
                </p>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
               <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="lg" className="gap-2">
                      <ZoomIn className="w-4 h-4" />
                      View Full Size Plans
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl w-full h-[90vh] p-0 overflow-hidden bg-white/95 backdrop-blur-xl border-none flex items-center justify-center">
                     <Carousel className="w-full max-w-4xl">
                      <CarouselContent>
                        <CarouselItem className="flex items-center justify-center h-[80vh] p-4">
                          <img 
                            src={groundFloorPlan} 
                            alt="Ground Floor Plan" 
                            className="max-w-full max-h-full object-contain"
                          />
                        </CarouselItem>
                        <CarouselItem className="flex items-center justify-center h-[80vh] p-4">
                          <img 
                            src={firstFloorPlan} 
                            alt="First Floor Plan" 
                            className="max-w-full max-h-full object-contain"
                          />
                        </CarouselItem>
                      </CarouselContent>
                      <CarouselPrevious className="left-2 lg:-left-12 bg-white/80 hover:bg-white border-none shadow-md" />
                      <CarouselNext className="right-2 lg:-right-12 bg-white/80 hover:bg-white border-none shadow-md" />
                    </Carousel>
                  </DialogContent>
                </Dialog>
            </div>
          </div>

          {/* Specs List */}
          <div className="bg-muted/30 p-8 rounded-xl border border-border">
             <h3 className="text-2xl font-bold mb-6">Villa Specifications</h3>
             <div className="grid md:grid-cols-3 gap-6">
               <ul className="space-y-3">
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> 140m² Living Area</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> 32m² Pool Deck</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Private Infinity Pool</li>
               </ul>
               <ul className="space-y-3">
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> 2 Bedrooms (En-suite)</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Western Kitchen</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Fully Furnished Option</li>
               </ul>
               <ul className="space-y-3">
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> High-speed Starlink Internet</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Emergency Generator (Full Power)</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Private Parking</li>
               </ul>
             </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
