import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Ecosystem } from "@/components/ecosystem";
import { HowItWorks, Vision } from "@/components/story";
import { Solutions } from "@/components/solutions";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main id="main-content">
        <Hero />
        <Ecosystem />
        <HowItWorks />
        <Solutions />
        <Vision />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
