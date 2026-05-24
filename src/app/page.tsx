import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Why from "@/components/Why";
import Fleet from "@/components/Fleet";
import Rides from "@/components/Rides";
import Riders from "@/components/Riders";
import Service from "@/components/Service";
import Join from "@/components/Join";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Why />
        <Fleet />
        <Rides />
        <Riders />
        <Service />
        <Join />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
