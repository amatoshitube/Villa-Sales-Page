import { useState } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, ZoomIn } from "lucide-react";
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
import diningImage from "@assets/1_1766073570555.png";
import bedImage from "@assets/12_1766069307448.png";
import bathImage from "@assets/13_1766069307449.png";
import livingRoomImage from "@assets/3_1766088823679.png";
import bedroomOceanViewImage from "@assets/11_1766089125725.png";
import masterBedroomOceanImage from "@assets/16_1766088823681.png";
import poolTeraceImage from "@assets/9_1766089901521.jpg";
import bathroomLuxuryImage from "@assets/14_1766089901521.png";
import groundFloorPlan from "@assets/image_1766224338258.png";
import firstFloorPlan from "@assets/image_1766224348470.png";

export default function AvailableVillas() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    diningImage,
    livingRoomImage,
    bedroomOceanViewImage,
    bathImage,
    bathroomLuxuryImage,
    poolTeraceImage,
    bedImage,
    masterBedroomOceanImage
  ];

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
          <div className="mb-24">
            <h2 className="text-3xl font-serif mb-8">Visual Gallery</h2>
            
            {/* Main Large Image */}
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-lg shadow-2xl mb-6 aspect-video"
            >
              <img 
                src={galleryImages[currentImageIndex]} 
                alt={`Villa Gallery Main`}
                className="w-full h-full object-cover"
              />
            </motion.div>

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
                <div className="bg-white p-4 border border-border shadow-sm rounded-lg h-[400px] flex items-center justify-center overflow-hidden">
                  <img 
                    src={groundFloorPlan} 
                    alt="Ground Floor Plan" 
                    className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-center">Ground Floor</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Open-plan living, kitchen, dining, pool terrace, and guest bedroom.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 border border-border shadow-sm rounded-lg h-[400px] flex items-center justify-center overflow-hidden">
                  <img 
                    src={firstFloorPlan} 
                    alt="First Floor Plan" 
                    className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-center">First Floor</h3>
                <p className="text-center text-muted-foreground text-sm">
                  Master suite with panoramic ocean views and private balcony.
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
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> 2 Bedrooms (En-suite)</li>
               </ul>
               <ul className="space-y-3">
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Private Infinity Pool</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Western Kitchen</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Fully Furnished Option</li>
               </ul>
               <ul className="space-y-3">
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Emergency Generator (Full Power)</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> High-speed Starlink Internet</li>
                 <li className="flex items-center gap-3"><Check className="text-primary w-5 h-5"/> Private Parking</li>
               </ul>
             </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
