import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GallerySection } from "@/components/sections/GallerySection";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <GallerySection sectionClassName="pt-8 sm:pt-12 lg:pt-16 pb-20 md:pb-28 bg-ivory" />
      </main>
      <Footer />
    </>
  );
}
