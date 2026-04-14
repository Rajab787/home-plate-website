import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Featured from "@/components/featured";
import Menu from "@/components/menu";
import About from "@/components/about";
import Testimonials from "@/components/testimonials";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Featured />
      <Menu />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
