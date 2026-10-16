import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import IntakeForm from "@/components/IntakeForm";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LavaBackground from "@/components/LavaBackground";

export default function IntakePage() {
  return (
    <>
      <LavaBackground />
      <Nav />
      <main className="flex-1">
        <div id="home" className="scroll-mt-24">
          <Hero />
        </div>
        <Services />
        <Reviews />
        <IntakeForm />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
