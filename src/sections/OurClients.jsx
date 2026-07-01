import { useEffect, useRef, useState } from "react";
import img1 from "../assets/a.jpg";
import img2 from "../assets/b.jpg";
import img3 from "../assets/c.jpg";
import img4 from "../assets/d.jpg";
import img5 from "../assets/e.jpg";

const projects = [
    { id: 1, img: img1 },
    { id: 2, img: img2 },
    { id: 3, img: img3 },   // middle = play button
    { id: 4, img: img4 },
    { id: 5, img: img5 },
];

const stage = (p, start, end) => Math.min(Math.max((p - start) / (end - start), 0), 1);

const OurClients = () => {
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    // detect mobile
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const el = sectionRef.current;
                if (el) {
                    const rect = el.getBoundingClientRect();
                    const total = el.offsetHeight - window.innerHeight;
                    const scrolled = Math.min(Math.max(-rect.top, 0), total);
                    setProgress(total > 0 ? scrolled / total : 0);
                }
                ticking = false;
            });
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scan = stage(progress, 0, 1);
    // on mobile the row slides more (cards are wider, need to move through them)
    const moveX = scan * (isMobile ? 120 : 25);

    // responsive card sizing
    const cardWidth = isMobile ? "48vw" : "16vw";
    const cardHeight = isMobile ? "55vh" : "72vh";

    return (
        <section ref={sectionRef} style={{ height: isMobile ? "250vh" : "200vh", background: "#09090B" }}>
            <div style={{
                position: "sticky",
                top: 0,
                height: "100vh",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}>
                {/* the row */}
                <div style={{
                    display: "flex",
                    gap: isMobile ? "12px" : "20px",
                    transform: `translate3d(-${moveX}vw, 0, 0)`,
                    willChange: "transform",
                    paddingLeft: isMobile ? "6vw" : "0",   // start with a little offset on mobile
                }}>
                    {projects.map((p, i) => {
                        return (
                            <div key={p.id} style={{
                                flex: `0 0 ${cardWidth}`,
                                width: cardWidth,
                                height: cardHeight,
                                borderRadius: "50% 50% 0 0",
                                overflow: "hidden",
                                position: "relative",
                            }}>
                                <img
                                    src={p.img}
                                    alt=""
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        left: "50%",
                                        width: "130%",
                                        height: "100%",
                                        objectFit: "cover",
                                        transform: `translate3d(calc(-50% + ${(scan - 0.5) * 10}%), 0, 0)`,
                                        willChange: "transform",
                                    }}
                                />

                                {i === 2 && (
                                    <div style={{
                                        position: "absolute", inset: 0,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                    }}>
                                        <div style={{
                                            width: isMobile ? "54px" : "70px",
                                            height: isMobile ? "54px" : "70px",
                                            borderRadius: "50%",
                                            background: "rgba(0,0,0,0.4)",
                                            border: "1px solid rgba(255,255,255,0.4)",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                        }}>
                                            <div style={{
                                                width: 0, height: 0,
                                                borderTop: "9px solid transparent",
                                                borderBottom: "9px solid transparent",
                                                borderLeft: "14px solid white",
                                                marginLeft: "4px",
                                            }} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div style={{
                    marginTop: isMobile ? "28px" : "40px",
                    display: "flex", alignItems: "center", gap: isMobile ? "10px" : "16px",
                    color: "white",
                    opacity: stage(progress, 0.2, 0.5),
                }}>
                    <span style={{ fontSize: isMobile ? "1.6rem" : "2.5rem", opacity: 0.5 }}>[</span>
                    <h2 style={{
                        fontSize: isMobile ? "1.8rem" : "3rem",
                        margin: 0, letterSpacing: "0.1em",
                        fontFamily: "sans-serif", fontWeight: 400,
                    }}>OUR CLIENTS</h2>
                    <span style={{ fontSize: isMobile ? "1.6rem" : "2.5rem", opacity: 0.5 }}>]</span>
                </div>
            </div>
        </section>
    );
};

export default OurClients;