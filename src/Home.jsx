import Hero from "./sections/Hero";
import Header from "./sections/Header";
import Services from "./sections/Services";
import ScrollingText from "./sections/ScrollingText";
import OurClients from "./sections/OurClients";
//import ClientLogos from "./sections/ClientLogos.jsx";
import Testimonials from "./assets/testimonials.jsx";
import Map from "./sections/Map.jsx";

export default function Home({ onEnquire }) {
    return (
        <>
            <Hero />
            <Header onEnquire={onEnquire} />
            <Services onEnquire={onEnquire} />
            <ScrollingText />
            <OurClients />
            {/*<ClientLogos />*/}
            <Testimonials />
            <Map />
        </>
    );
}