import { useEffect, useState, useRef } from "react";
// Hero 1 images
import day1 from "../assets/day.jpeg";
import night1 from "../assets/night.jpeg";
// Hero 2 images
import day2 from "../assets/33.png";
import night2 from "../assets/55.png";
// Hero 3 images  (swap these for your 3rd pair)
import day3 from "../assets/cccd.png";
import night3 from "../assets/cccn.png";

// the 3 hero options
const heroes = [
    { id: 1, day: day1, night: night1, pos: "center" },
    { id: 2, day: day2, night: night2, pos: "center" },
    { id: 3, day: day3, night: night3, pos: "center 30%" },   // ← show top of tall image
];

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [selected, setSelected] = useState(0);   // which hero (0,1,2)

    useEffect(() => {
        let t = false;
        const onScroll = () => {
            if (t) return; t = true;
            requestAnimationFrame(() => { setScrollY(window.scrollY); t = false; });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const current = heroes[selected];
    const dayOpacity = Math.max(1 - scrollY / 300, 0);   // day fades to night on scroll

    const btn = (active) => ({
        background: active ? "rgba(255,255,255,0.9)" : "transparent",
        border: "1px solid rgba(255,255,255,0.6)",
        color: active ? "#09090B" : "white",
        width: "32px", height: "32px",
        fontSize: "0.75rem",
        cursor: "pointer",
        borderRadius: "50%",
    });

    return (
        <div style={{ height: "150vh", position: "relative" }}>
            <div style={{ height: "100vh", position: "sticky", top: 0, overflow: "hidden" }}>

                {/* NIGHT layer */}
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: `url(${current.night})`,
                    backgroundSize: "cover", backgroundPosition: current.pos || "center",
                    zIndex: 0,
                }} />

                {/* DAY layer — fades on scroll */}
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: `url(${current.day})`,

                    backgroundSize: "cover", backgroundPosition: current.pos || "center",
                    opacity: dayOpacity,
                    transition: "opacity 0.3s ease",
                    zIndex: 1,
                }} />

                {/* vertical label */}
                <span style={{
                    position: "absolute", top: "30%",
                    left: isMobile ? "14px" : "5%",
                    transform: "translateY(-50%)",
                    writingMode: "vertical-rl",
                    letterSpacing: "0.4em",
                    fontSize: isMobile ? "0.55rem" : "0.7rem",
                    color: "white",
                    opacity: Math.max(0.7 - scrollY / 500, 0),
                    zIndex: 3,
                }}>ICAD GROUP</span>

                {/* ICAD title */}
                <h1 style={{
                    position: "absolute",
                    top: isMobile ? "26%" : "10%",
                    left: isMobile ? "40%" : "52%",
                    transform: `translateX(-50%) translateY(${scrollY * 0.15}px)`,
                    whiteSpace: "nowrap",
                    color: "white",
                    fontSize: isMobile ? "26vw" : "20vw",
                    fontWeight: 400,
                    lineHeight: 1, margin: 10,
                    opacity: Math.max(1 - scrollY / 400, 0),
                    fontFamily: "'Coolvetica', sans-serif",
                    zIndex: 2, pointerEvents: "none",
                    mixBlendMode: "overlay",
                }}>ICAD</h1>

                {/* HERO PICKER — buttons 1 / 2 / 3 */}
                <div style={{
                    position: "absolute",
                    bottom: isMobile ? "24px" : "32px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: "10px",
                    zIndex: 4,
                    opacity: Math.max(1 - scrollY / 250, 0),
                }}>
                    {heroes.map((h, i) => (
                        <button key={h.id} style={btn(selected === i)} onClick={() => setSelected(i)}>
                            {h.id}
                        </button>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Hero;