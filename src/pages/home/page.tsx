import { useEffect } from "react";
import Navbar from "@/components/feature/Navbar";
import Hero from "@/components/feature/Hero";
import TrustBar from "@/components/feature/TrustBar";
import FeaturedWork from "@/components/feature/FeaturedWork";
import Gallery from "@/components/feature/Gallery";
import Services from "@/components/feature/Services";
import ChristmasLights from "@/components/feature/ChristmasLights";
import Reviews from "@/components/feature/Reviews";
import ServiceArea from "@/components/feature/ServiceArea";
import QuoteForm from "@/components/feature/QuoteForm";
import Footer from "@/components/feature/Footer";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.12 },
    );
    const targets = document.querySelectorAll(".reveal");
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background-50 min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <FeaturedWork />
        <Gallery />
        <Services />
        <ChristmasLights />
        <Reviews />
        <ServiceArea />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}