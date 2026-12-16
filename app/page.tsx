import BestSellers from "@/src/components/BestSellers";
import FinalCTA from "@/src/components/FinalCTA";
import Hero from "@/src/components/Hero";
import PartnershipProgram from "@/src/components/PartnershipProgram";
import PerformanceSection from "@/src/components/PerformanceSection";
import TeamGallery from "@/src/components/TeamGallery";
import TeamPackages from "@/src/components/TeamPackages";
import Testimonials from "@/src/components/Testimonials";
import SalesBanner from "@/src/components/SalesBanner";



export default function Home() {
  return (
    <main className="w-full max-w-[100vw] min-w-0 overflow-x-hidden">
      <Hero />
      
      <BestSellers />
     <SalesBanner />
      {/* <ShopByNeed /> */}
      <PerformanceSection />
      <TeamPackages />
      <PartnershipProgram />
      {/* <VideoShowcase /> */}
      <Testimonials />
      <FinalCTA />
      <TeamGallery />
    </main>
  );
}