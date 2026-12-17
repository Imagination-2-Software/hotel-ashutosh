import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GallerySection } from "@/components/sections/GallerySection";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 md:pt-40">
        <GallerySection />
      </main>
      <Footer />
    </>
  );
}
