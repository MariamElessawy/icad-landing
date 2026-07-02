import { Routes, Route } from "react-router";
import { useState } from "react";
import Home from "./Home";
import About from "./sections/About";
// import Contact from "./sections/Contact";

function App() {
    const [contactOpen, setContactOpen] = useState(false);
    const openContact = () => setContactOpen(true);

    return (
        <>
            <Routes>
                <Route path="/" element={<Home onEnquire={openContact} />} />
                <Route path="/about" element={<About onEnquire={openContact} />} />
            </Routes>

            {/* Modal lives above the routes so it overlays every page */}
            {/* <Contact isOpen={contactOpen} onClose={() => setContactOpen(false)} /> */}
        </>
    );
}

export default App;