"use client";

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import LatestProducts from "@/components/LatestProducts";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import type { Review } from "@/types/review";

const Index = ({ reviews = [] }: { reviews?: Review[] }) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <LatestProducts />
        <TestimonialsSection reviews={reviews} />
        <AboutSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
