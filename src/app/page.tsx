import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Testimonials } from "@/components/sections/testimonials";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { LocationPreview } from "@/components/sections/location-preview";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Testimonials />
      <GalleryPreview />
      <LocationPreview />
    </>
  );
}
