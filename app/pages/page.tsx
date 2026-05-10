import About from "../components/about";
import Contact from "../components/contact";
import CTABanner from "../components/CTAbanner";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Hero from "../components/hero";
import Modules from "../components/module";
import Navbar from "../components/navbar";
import Stats from "../components/stats";
import Testimonials from "../components/testimonial";
import { LanguageProvider } from "../i18n/LanguageContext";

const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body, button, input, textarea { font-family: 'Comfortaa', cursive !important; }
`;
export default function GuruSolutionsLanding() {
  return (
    <LanguageProvider>
      <>
        <style>{fontStyle}</style>
        <div className="min-h-screen bg-[#faf9f7] w-full mx-auto border-x border-[#e7dcc4]" style={{ fontFamily: "'Comfortaa', cursive" }}>
          <Navbar />
          <Hero />
          <Stats />
          <About />
          <Modules />
          <Testimonials />
          {/* <Partners /> */}
          <FAQ />
          <Contact />
          <CTABanner />
          <Footer />
        </div>
      </>
    </LanguageProvider>
  );
}