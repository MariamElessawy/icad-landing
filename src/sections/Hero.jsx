import { useEffect, useState } from "react";
import dayImg from "../assets/day.jpeg";
import nightImg from "../assets/night.jpeg";

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    return (
        <div style={{ height: "150vh", position: "relative" }}>
            <div style={{ height: "100vh", position: "sticky", top: 0, overflow: "hidden" }}>

                {/* NIGHT layer */}
                <div style={{
                    position: "absolute", top: 0, left: 0,
                    width: "100%", height: "100%",
                    backgroundImage: `url(${nightImg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    zIndex: 0,
                }} />

                {/* DAY layer — fades out on scroll */}
                <div style={{
                    position: "absolute", top: 0, left: 0,
                    width: "100%", height: "100%",
                    backgroundImage: `url(${dayImg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: Math.max(1 - scrollY / 300, 0),
                    zIndex: 1,
                }} />

                {/* small vertical label */}
                <span style={{
                    position: "absolute",
                    top: "30%",
                    left: isMobile ? "14px" : "5%",
                    transform: "translateY(-50%)",
                    writingMode: "vertical-rl",
                    letterSpacing: "0.4em",
                    fontSize: isMobile ? "0.55rem" : "0.7rem",
                    color: "white",
                    opacity: Math.max(0.7 - scrollY / 500, 0),
                    zIndex: 3,
                }}>ICAD GROUP</span>

                {/* big ICAD — clean, upper-center */}
                <h1 style={{
                    position: "absolute",
                    top: isMobile ? "26%" : "10%",
                    left: isMobile ? "40%" : "32%",
                    transform: `translateX(-50%) translateY(${scrollY * 0.15}px)`,
                    width: "auto",
                    whiteSpace: "nowrap",
                    color: "white",
                    fontSize: isMobile ? "26vw" : "20vw",
                    fontWeight: 400,
                    letterSpacing: "0.02em",
                    lineHeight: 1,
                    margin: 10,
                    opacity: Math.max(1 - scrollY / 400, 0),
                    fontFamily: "'Coolvetica', sans-serif",
                    zIndex: 2,
                    pointerEvents: "none",
                    mixBlendMode: "overlay",          // ← the blend effect
                }}>ICAD </h1>

            </div>
        </div>
    );
};

export default Hero;