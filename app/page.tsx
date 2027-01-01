import BestSellers from "@/src/components/BestSellers";
import FinalCTA from "@/src/components/FinalCTA";
import Hero from "@/src/components/Hero";
import PartnershipProgram from "@/src/components/PartnershipProgram";
import PerformanceSection from "@/src/components/PerformanceSection";
import TeamGallery from "@/src/components/TeamGallery";
import TeamPackages from "@/src/components/TeamPackages";
import Testimonials from "@/src/components/Testimonials";
import SalesBanner from "@/src/components/SalesBanner";
import ReadyToShip from "@/src/components/ReadyToShip";



export default function Home() {
  return (
    <main className="w-full max-w-[100vw] min-w-0 overflow-x-hidden">
      <Hero />

      <ReadyToShip/>
     
     {/* <SalesBanner /> */}
      {/* <ShopByNeed /> */}
      <PerformanceSection />
      <TeamPackages />
      <PartnershipProgram />
      {/* <VideoShowcase /> */}
      <Testimonials />
       <BestSellers />
      <FinalCTA />
      <TeamGallery />
    </main>
  );
}

// "use client";

// import Image from "next/image";
// import Link from "next/link";

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-[#0047AB] text-white">

//       <section className="flex min-h-screen flex-col justify-between px-7 py-8 md:px-16 md:py-12">

//        {/* Logo */}
// <div className="relative mx-auto h-24 w-64 md:h-28 md:w-80">
//   <Image
//     src="/LilylocksLogo.png"
//     alt="LilyLocks"
//     fill
//     priority
//     className="object-contain object-center"
//   />
// </div>

//         {/* Main Content */}
//         <div className="mx-auto my-16 w-full max-w-4xl text-center">

//           <p className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#E8FF00] md:text-sm">
//             A New Era of LilyLocks
//           </p>

//           <h1 className="heading-font text-5xl font-bold uppercase leading-[1.05] md:text-7xl lg:text-8xl">
//             NEW LOOK.
//             <br />
//             NEW ENERGY.
//             <br />
//             SAME LILYLOCKS.
//           </h1>

//           <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/90 md:text-xl">
//             We're refreshing our brand and reimagining
//             the LilyLocks experience. Our website is
//             currently under construction as we prepare
//             for our next chapter.
//           </p>

//           {/* Website Notice */}
//           <div className="mx-auto mt-9 max-w-xl border border-white/30 bg-black/10 px-6 py-5">
//             <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8FF00]">
//               Website Under Construction
//             </p>

//             <p className="mt-2 text-sm leading-6 text-white/90">
//               Our online store is being updated. You can
//               still shop LilyLocks and check on existing
//               orders using the links below.
//             </p>
//           </div>

//           {/* Action Buttons */}
//           <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

//             <Link
//               href="https://www.amazon.com/stores/page/C760A26C-14C5-4999-9A30-D94E54CC251E"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex w-full items-center justify-center bg-[#E8FF00] px-9 py-5 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white sm:w-auto"
//             >
//               Find Us on Amazon →
//             </Link>

//             <Link
//               href="https://lilylocks-2.myshopify.com/apps/order-status"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex w-full items-center justify-center border-2 border-white px-9 py-5 text-sm font-bold uppercase tracking-widest text-white transition hover:border-[#ff0a8a] hover:bg-[#ff0a8a] sm:w-auto"
//             >
//               Check Your Order →
//             </Link>

//           </div>

//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between border-t border-white/30 pt-5">

//           <p className="text-[9px] font-medium tracking-[0.2em] text-white/80 md:text-xs">
//             PERFORMANCE. STYLE. CONFIDENCE.
//           </p>

//           <p className="text-[9px] tracking-widest text-white/80 md:text-xs">
//             EST. 2024
//           </p>

//         </div>

//       </section>
//     </main>
//   );
// }