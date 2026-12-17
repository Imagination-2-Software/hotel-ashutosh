import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DiningPreview } from "@/components/sections/DiningPreview";

export default function RestaurantPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 md:pt-40">
        <DiningPreview />
      </main>
      <Footer />
    </>
  );
}
