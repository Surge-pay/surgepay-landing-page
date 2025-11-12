import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ValueProposition } from "@/components/ValueProposition";
import { FAQ } from "@/components/FAQ";
import { BackedBy } from "@/components/BackedBy";
import { Footer } from "@/components/Footer";
import { SuccessModal } from "@/components/SuccessModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <BackedBy />
      <Features />
      <ValueProposition />
      <FAQ />
      <Footer />
      <SuccessModal />
    </main>
  );
}
