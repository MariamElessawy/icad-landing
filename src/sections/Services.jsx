import { useEffect, useRef, useState } from "react";
import airs from "../assets/airs.jpg";
import camera from "../assets/camera.jpg";
import plumbing from "../assets/plumbing.jpg";
import hum from "../assets/hum.jpg";
import struct from "../assets/struct.jpg";

const services = [
    { id: 1, number: "01", category: "Architecture & Interiors", title: "Residential Sanctuaries", img: airs, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 2, number: "02", category: "Workplace & Retail", title: "Commercial Monoliths", img: plumbing, desc: "Environments engineered for ambition." },
    { id: 3, number: "03", category: "Design Strategy", title: "Concept & Vision", img: camera, desc: "Narratives rooted in context, light, and the human condition." },
    { id: 4, number: "04", category: "Specification & Sourcing", title: "Material Curation", img: struct, desc: "Every surface tells a story." },
    { id: 5, number: "05", category: "F&B & Leisure", title: "Hospitality Experience", img: hum, desc: "Atmospheres where the space becomes the product." },
];

const Services = ({ onEnquire }) => {
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useRef(null);
    const rowRef = useRef(null);       // ← we write transform directly here
    const barRef = useRef(null);       // ← progress bar fill
    const numRef = useRef(null);       // ← active counter

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    // DESKTOP scroll effect — ref + rAF, NO setState (no re-render storm)
    useEffect(() => {
        if (isMobile) return;   // mobile uses native swipe, skip this entirely
        let t = false;
        const onScroll = () => {
            if (t) return; t = true;
            requestAnimationFrame(() => {
                const el = sectionRef.current;
                if (el && rowRef.current) {
                    const rect = el.getBoundingClientRect();
                    const total = el.offsetHeight - window.innerHeight;
                    const scrolled = Math.min(Math.max(-rect.top, 0), total);
                    const progress = total > 0 ? scrolled / total : 0;

                    const moveX = progress * Math.max(services.length * 27.5 - 90, 0);
                    rowRef.current.style.transform = `translate3d(-${moveX}vw, 0, 0)`;
                    if (barRef.current) barRef.current.style.width = `${progress * 100}%`;
                    if (numRef.current) {
                        const active = Math.min(Math.round(progress * (services.length - 1)) + 1, services.length);
                        numRef.current.textContent = String(active).padStart(2, "0");
                    }
                }
                t = false;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, [isMobile]);

    // ---------- MOBILE: simple native swipe carousel ----------
    if (isMobile) {
        return (
            <section style={{ background: "#09090B", color: "white", padding: "60px 0 40px" }}>
                <div style={{ padding: "0 6%", marginBottom: "24px" }}>
                    <p style={{ letterSpacing: "0.4em", fontSize: "0.5rem", opacity: 0.5, margin: 0 }}>THE SCOPE OF OUR CRAFT</p>
                    <h2 style={{ fontSize: "2.4rem", margin: "8px 0 0", lineHeight: 0.95, fontWeight: 300 }}>
                        <span style={{ display: "block" }}>What We</span>
                        <span style={{ display: "block", color: "#5F5F60", fontStyle: "italic" }}>Elevate</span>
                    </h2>
                </div>

                {/* native swipe strip — smooth, no JS */}
                <div style={{
                    display: "flex",
                    gap: "16px",
                    overflowX: "auto",
                    padding: "0 6%",
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                }}>
                    {services.map((s) => (
                        <div key={s.id} style={{
                            flex: "0 0 80vw",
                            height: "50vh",
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: "4px",
                            scrollSnapAlign: "start",
                            display: "flex",
                            alignItems: "flex-end",
                            padding: "20px",
                        }}>
                            <div style={{
                                position: "absolute", inset: 0,
                                backgroundImage: `url(${s.img})`,
                                backgroundSize: "cover", backgroundPosition: "center",
                            }} />
                            <div style={{ position: "relative", zIndex: 1 }}>
                                <p style={{ letterSpacing: "0.2em", fontSize: "0.6rem", opacity: 0.7, margin: 0 }}>{s.category.toUpperCase()}</p>
                                <h3 style={{ fontSize: "1.5rem", margin: "4px 0 10px", fontFamily: "'Coolvetica', sans-serif" }}>{s.title}</h3>
                                <button onClick={onEnquire} style={{
                                    background: "transparent", border: "1px solid rgba(255,255,255,0.6)",
                                    color: "white", padding: "8px 20px", fontSize: "0.7rem",
                                    letterSpacing: "0.2em", borderRadius: "2px",
                                }}>ENQUIRE →</button>
                            </div>
                        </div>
                    ))}
                </div>
                <p style={{ textAlign: "center", letterSpacing: "0.3em", fontSize: "0.6rem", opacity: 0.4, marginTop: "20px" }}>
                    SWIPE TO EXPLORE →
                </p>
            </section>
        );
    }

    // ---------- DESKTOP: scroll-hijack (ref-driven, no re-renders) ----------
    return (
        <section ref={sectionRef} style={{ height: "300vh", position: "relative", zIndex: 1, background: "#09090B" }}>
            <div style={{
                position: "sticky", top: 0, height: "100vh", overflow: "hidden",
                color: "white", display: "flex", flexDirection: "column",
                justifyContent: "space-between", paddingTop: "120px", paddingBottom: "40px",
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "0 5%", marginBottom: 10 }}>
                    <div>
                        <p style={{ letterSpacing: "0.6em", fontSize: "0.6rem", opacity: 0.5, margin: 16 }}>THE SCOPE OF OUR CRAFT</p>
                        <h2 style={{ fontSize: "4.3rem", margin: 0, lineHeight: 0.95, paddingLeft: 8, fontWeight: 300 }}>
                            <span style={{ display: "block", color: "#ffffff" }}>What We</span>
                            <span style={{ display: "block", color: "#5F5F60", fontStyle: "italic" }}>Elevate</span>
                        </h2>
                    </div>
                    <div style={{ fontFamily: "monospace", fontSize: "1.5rem" }}>
                        <span ref={numRef}>01</span> <span style={{ opacity: 0.4 }}>/ 0{services.length}</span>
                    </div>
                </div>

                {/* row — transform written directly via rowRef */}
                <div ref={rowRef} style={{ display: "flex", gap: "1.5vw", padding: "0 5%", willChange: "transform" }}>
                    {services.map((s) => (
                        <ServiceCard key={s.id} s={s} onEnquire={onEnquire} />
                    ))}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "20px", padding: "0 5%", marginTop: "20px" }}>
                    <div style={{ width: "35%", height: "1px", background: "rgba(255,255,255,0.15)", position: "relative" }}>
                        <div ref={barRef} style={{ position: "absolute", left: 0, top: 0, height: "100%", width: "0%", background: "rgba(255,255,255,0.8)" }} />
                    </div>
                    <span style={{ letterSpacing: "0.3em", fontSize: "0.7rem", opacity: 0.5, whiteSpace: "nowrap" }}>DRAG OR SCROLL TO EXPLORE</span>
                </div>
            </div>
        </section>
    );
};

// card as its own component so hover state doesn't re-render the whole row
const ServiceCard = ({ s, onEnquire }) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div style={{
            flex: "0 0 26vw", height: "51vh", overflow: "hidden",
            position: "relative", display: "flex", alignItems: "flex-end", padding: "30px",
        }}
             onMouseEnter={() => setIsHovered(true)}
             onMouseLeave={() => setIsHovered(false)}>
            <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `url(${s.img})`, backgroundSize: "cover", backgroundPosition: "center",
                transform: isHovered ? "scale(1.08)" : "scale(1)",
                transition: "transform 0.6s ease", zIndex: 0,
            }} />
            <span style={{ position: "absolute", top: 30, right: 40, opacity: 0.4, zIndex: 1 }}>{s.number}</span>
            <div style={{ position: "relative", zIndex: 1 }}>
                <p style={{ letterSpacing: "0.2em", fontSize: "0.75rem", opacity: 0.6, margin: 0 }}>{s.category.toUpperCase()}</p>
                <h3 style={{ fontSize: "2.2rem", margin: 0, fontFamily: "'Coolvetica', sans-serif",
                    transform: isHovered ? "translateY(-10px)" : "translateY(0)", transition: "transform 0.4s ease" }}>{s.title}</h3>
                <p style={{ opacity: isHovered ? 1 : 0, maxHeight: isHovered ? "100px" : "0", overflow: "hidden", transition: "all 0.4s ease", margin: 0 }}>{s.desc}</p>
                <button onClick={onEnquire} style={{
                    marginTop: "16px", opacity: isHovered ? 1 : 0, maxHeight: isHovered ? "50px" : "0",
                    overflow: "hidden", transition: "all 0.4s ease", background: "transparent",
                    border: "1px solid rgba(255,255,255,0.6)", color: "white", padding: "8px 20px",
                    fontSize: "0.7rem", letterSpacing: "0.2em", cursor: "pointer", borderRadius: "2px",
                }}>ENQUIRE →</button>
            </div>
        </div>
    );
};

export default Services;