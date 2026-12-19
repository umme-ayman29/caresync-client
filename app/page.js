import Hero from "@/components/home/Hero";
import FeaturedDoctors from "@/components/home/FeaturedDoctors";
import DepartmentsSection from "@/components/home/DepartmentsSection";
import HowItWorks from "@/components/home/HowItWorks";
import TrustSection from "@/components/home/TrustSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDoctors />
      <DepartmentsSection />
      <HowItWorks />
      <TrustSection />
    </>
  );
}