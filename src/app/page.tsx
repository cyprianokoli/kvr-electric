import { FAQ } from "@/components/FAQ";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Guarantee } from "@/components/Guarantee";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { TopBar } from "@/components/TopBar";
import { TrustStrip } from "@/components/TrustStrip";
import { WhyKvr } from "@/components/WhyKvr";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyKvr />
        <Guarantee />
        <ServiceArea />
        <Reviews />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
