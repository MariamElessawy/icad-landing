import Hero from "./sections/Hero";
import Services from "./sections/Services";
import ScrollingText from "./sections/ScrollingText";
import OurClients from "./sections/OurClients";
import Testimonials from "./assets/testimonials.jsx";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Header from "./sections/Header";
import { useState } from "react";
function App() {
    const [contactOpen, setContactOpen] = useState(false);
  return (
      <>
        <Hero />
          <Header onEnquire={() => setContactOpen(true)} />
          <Services onEnquire={() => setContactOpen(true)} />
          <ScrollingText />
          <OurClients   />
          <Testimonials />
          <Contact isOpen={contactOpen} onClose={() => setContactOpen(false)} />
          <Footer onEnquire={() => setContactOpen(true)} />
        {/*<section style={{ height: "100vh" }} />*/}
      </>
  );
}

export default App;