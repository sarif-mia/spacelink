import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Packages from "./components/Packages";
import MediaPortal from "./components/MediaPortal";
import Coverage from "./components/Coverage";
import Services from "./components/Services";
import Payment from "./components/Payment";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div
      className="min-h-screen w-full bg-[#FFFEFB] text-[#1E1B4B] antialiased selection:bg-[#7C3AED] selection:text-white overflow-x-clip"
      style={{ paddingTop: "var(--safe-area-inset-top)", boxSizing: "border-box" }}
    >
      <Header />
      <Hero />
      <WhyUs />
      <Packages />
      <MediaPortal />
      <Coverage />
      <Services />
      <Payment />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
