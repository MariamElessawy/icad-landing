import { useEffect, useRef, useState } from "react";
import airs from "../assets/airs.jpg";
import camera from "../assets/camera.jpg";
import plumbing from "../assets/plumbing.jpg";
import hum from "../assets/hum.jpg";
import struct from "../assets/struct.jpg";

const services = [
    { id: 1, number: "01", category: "Architecture & Interiors", title: "Residential Sanctuaries", color: "#3a3a3a", img: airs, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 2, number: "02", category: "Workplace & Retail", title: "Commercial Monoliths", color: "#5a4a3a", img: plumbing, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 3, number: "03", category: "Design Strategy", title: "Concept & Vision", color: "#2a3a4a", img: camera, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 4, number: "04", category: "Specification & Sourcing", title: "Material Curation", color: "#4a3a3a", img: struct, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 5, number: "05", category: "F&B & Leisure", title: "Hospitality Experience", color: "#3a4a3a", img: hum, desc: "Narratives rooted in context, light, and the human condition." },
];

const Services = ({onEnquire}) => {
    const [hovered, setHovered] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);

    // detect mobile
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = el.offsetHeight - window.innerHeight;
            const scrolled = Math.min(Math.max(-rect.top, 0), total);
            setProgress(total > 0 ? scrolled / total : 0);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // responsive card sizing
    const cardW = isMobile ? 78 : 26;          // vw per card
    const gapVw = isMobile ? 4 : 1.5;
    const cardStep = cardW + gapVw;
    // slide so the last card lands in view (viewport ~ 100vw minus padding)
    const moveX = progress * Math.max(services.length * cardStep - (isMobile ? 88 : 90), 0);
    const active = Math.min(Math.round(progress * (services.length - 1)) + 1, services.length);

    return (
        <section ref={sectionRef} style={{ height: "300vh", position: "relative", zIndex: 1, background: "#09090B" }}>
            <div style={{
                position: "sticky", top: 0, height: "100vh", overflow: "hidden",
                color: "white", display: "flex", flexDirection: "column",
                justifyContent: "space-between",
                paddingTop: isMobile ? "70px" : "120px",
                paddingBottom: isMobile ? "24px" : "40px",
            }}>
                {/* header */}
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    padding: "0 5%",
                    marginBottom: 10,
                }}>
                    <div>
                        <p style={{ letterSpacing: "0.6em", fontSize: isMobile ? "0.5rem" : "0.6rem", opacity: 0.5, margin: isMobile ? "8px" : "16px" }}>THE SCOPE OF OUR CRAFT</p>
                        <h2 style={{ fontSize: isMobile ? "2.4rem" : "4.3rem", margin: 0, lineHeight: 0.95, paddingLeft: 8, fontFamily: "sans-serif", fontWeight: 300 }}>
                            <span style={{ display: "block", color: "#ffffff" }}>What We</span>
                            <span style={{ display: "block", color: "#5F5F60", fontStyle: "italic" }}>Elevate</span>
                        </h2>
                    </div>
                    <div style={{ fontFamily: "monospace", fontSize: isMobile ? "1rem" : "1.5rem" }}>
                        {String(active).padStart(2, "0")} <span style={{ opacity: 0.4 }}>/ 0{services.length}</span>
                    </div>
                </div>

                {/* the row that slides left */}
                <div style={{ display: "flex", gap: `${gapVw}vw`, padding: "0 5%", transform: `translate3d(-${moveX}vw, 0, 0)`, transition: "transform 0.1s linear", willChange: "transform" }}>
                    {services.map((s) => {
                        const isHovered = hovered === s.id;
                        return (
                            <div key={s.id} style={{
                                flex: `0 0 ${cardW}vw`,
                                height: isMobile ? "44vh" : "51vh",
                                overflow: "hidden",
                                position: "relative",
                                display: "flex",
                                alignItems: "flex-end",
                                padding: isMobile ? "20px" : "30px",
                            }} onMouseEnter={() => setHovered(s.id)}
                                 onMouseLeave={() => setHovered(null)}
                                 onTouchStart={() => setHovered(s.id)}>

                                <div style={{
                                    position: "absolute",
                                    inset: 0,
                                    backgroundImage: `url(${s.img})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    transform: isHovered ? "scale(1.08)" : "scale(1)",
                                    transition: "transform 0.6s ease",
                                    zIndex: 0,
                                }} />

                                <span style={{ position: "absolute", top: isMobile ? 20 : 30, right: isMobile ? 24 : 40, opacity: 0.4, zIndex: 1 }}>{s.number}</span>

                                <div style={{ position: "relative", zIndex: 1 }}>
                                    <p style={{ letterSpacing: "0.2em", fontSize: isMobile ? "0.65rem" : "0.75rem", opacity: 0.6, margin: 0 }}>{s.category.toUpperCase()}</p>
                                    <h3 style={{ fontSize: isMobile ? "1.5rem" : "2.2rem", margin: 0, fontFamily: "'Coolvetica', sans-serif",
                                        transform: isHovered ? "translateY(-10px)" : "translateY(0)",
                                        transition: "transform 0.4s ease",
                                    }}>{s.title}</h3>
                                    <p style={{
                                        opacity: isHovered ? 1 : 0,
                                        maxHeight: isHovered ? "100px" : "0",
                                        overflow: "hidden",
                                        transition: "all 0.4s ease",
                                        margin: 0,
                                        fontSize: isMobile ? "0.85rem" : "1rem",
                                    }}>{s.desc}</p>
                                    <button
                                        onClick={() => { console.log("clicked!"); onEnquire(); }}                                        style={{
                                            marginTop: "16px",
                                            opacity: isHovered ? 1 : 0,
                                            maxHeight: isHovered ? "50px" : "0",
                                            overflow: "hidden",
                                            transition: "all 0.4s ease",
                                            background: "transparent",
                                            border: "1px solid rgba(255,255,255,0.6)",
                                            color: "white",
                                            padding: "8px 20px",
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.2em",
                                            cursor: "pointer",
                                            borderRadius: "2px",
                                        }}
                                    >
                                        ENQUIRE →
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* progress bar */}
                <div style={{ display: "flex", alignItems: "center", gap: "20px", padding: "0 5%", marginTop: "20px" }}>
                    <div style={{ width: isMobile ? "55%" : "35%", height: "1px", background: "rgba(255,255,255,0.15)", position: "relative" }}>
                        <div style={{
                            position: "absolute", left: 0, top: 0, height: "100%",
                            width: `${progress * 100}%`,
                            background: "rgba(255,255,255,0.8)",
                        }} />
                    </div>
                    <span style={{ letterSpacing: "0.3em", fontSize: isMobile ? "0.6rem" : "0.7rem", opacity: 0.5, whiteSpace: "nowrap" }}>
                        DRAG OR SCROLL TO EXPLORE
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Services;