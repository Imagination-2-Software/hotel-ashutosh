import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BanquetCelebrations } from "@/components/sections/BanquetCelebrations";

export default function BanquetPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 md:pt-40">
        <BanquetCelebrations />
      </main>
      <Footer />
    </>
  );
}
