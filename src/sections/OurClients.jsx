import { useEffect, useRef, useState } from "react";
import img1 from "../assets/a.jpg";
import img2 from "../assets/b.jpg";
import img3 from "../assets/c.jpg";
import img4 from "../assets/d.jpg";
import img5 from "../assets/e.jpg";

const projects = [
    { id: 1, img: img1 },
    { id: 2, img: img2 },
    { id: 3, img: img3 },
    { id: 4, img: img4 },
    { id: 5, img: img5 },
    { id: 6, img: img4 },
    { id: 7, img: img5 },
];

const OurClients = () => {
    const rowRef = useRef(null);
    const sectionRef = useRef(null);
    const imgRefs = useRef([]);
    const titleRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    // scan on scroll — ref + rAF, writes only transform to the image layer
    useEffect(() => {
        if (isMobile) return;
        let t = false;
        const onScroll = () => {
            if (t) return; t = true;
            requestAnimationFrame(() => {
                const el = sectionRef.current;
                if (el && rowRef.current) {
                    const rect = el.getBoundingClientRect();
                    const total = el.offsetHeight - window.innerHeight;
                    const scrolled = Math.min(Math.max(-rect.top, 0), total);
                    const scan = total > 0 ? scrolled / total : 0;

                    // row slide — clamped so last card stops at the edge (no black)
                    const rowW = rowRef.current.scrollWidth;      // total row width in px
                    const viewW = window.innerWidth;
                    const maxSlide = Math.max(rowW - viewW + viewW * 0.1, 0);  // leave 10% padding
                    const moveX = scan * maxSlide;
                    rowRef.current.style.transform = `translate3d(-${moveX}px, 0, 0)`;

                    // scan pans images while row slides
                    const pan = (scan - 0.5) * 16;
                    imgRefs.current.forEach((im) => {
                        if (im) im.style.transform = `translate3d(calc(-50% + ${pan}%), 0, 0)`;
                    });

                    if (titleRef.current) {
                        titleRef.current.style.opacity = Math.min(Math.max((scan - 0.15) / 0.3, 0), 1);
                    }
                }
                t = false;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, [isMobile]);

    const PlayBtn = () => (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
            <div style={{
                width: isMobile ? "54px" : "70px", height: isMobile ? "54px" : "70px",
                borderRadius: "50%", background: "rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,255,255,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
            }}>
                <div style={{ width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderLeft: "14px solid white", marginLeft: "4px" }} />
            </div>
        </div>
    );

    // arch frame — the KEY: clip + own GPU layer, baked once
    const Arch = ({ p, i, w, h }) => (
        <div style={{
            flex: `0 0 ${w}`, width: w, height: h,
            borderRadius: "50% 50% 0 0",
            overflow: "hidden",
            position: "relative",
            transform: "translateZ(0)",     // ← own layer: bakes the arch mask once
            contain: "paint",               // ← tells browser: clip is isolated, don't repaint outside
        }}>
            <img
                ref={(el) => (imgRefs.current[i] = el)}
                src={p.img} alt=""
                style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    height: "100%",
                    width: "auto",           // ← let height drive, width auto = no distortion
                    minWidth: "160%",        // ← ensure it's wider than the frame
                    objectFit: "cover",
                    transform: "translate3d(-50%, 0, 0)",
                    willChange: "transform",
                }}
            />
            {i === 2 && <PlayBtn />}
        </div>
    );

    // ---------- MOBILE: native swipe ----------
    if (isMobile) {
        return (
            <section style={{ background: "#09090B", padding: "50px 0" }}>
                <div  style={{ display: "flex", gap: "14px", overflowX: "auto", padding: "0 6%", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch"}}>
                    {projects.map((p, i) => (
                        <div key={p.id} style={{ flex: "0 0 62vw", height: "62vh", borderRadius: "50% 50% 0 0", overflow: "hidden", position: "relative", scrollSnapAlign: "center" }}>
                            <img src={p.img} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                            {i === 2 && <PlayBtn />}
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", color: "white" }}>
                    <span style={{ fontSize: "1.6rem", opacity: 0.5 }}>[</span>
                    <h2 style={{ fontSize: "1.8rem", margin: 0, letterSpacing: "0.1em", fontWeight: 400 }}>OUR CLIENTS</h2>
                    <span style={{ fontSize: "1.6rem", opacity: 0.5 }}>]</span>
                </div>
            </section>
        );
    }

    // ---------- DESKTOP: scan on scroll (smooth) ----------
    return (
        <section ref={sectionRef} style={{ height: "130vh", background: "#09090B" }}>
            <div style={{
                position: "sticky", top: 0, height: "120vh", overflow: "hidden",
                display: "flex", flexDirection: "column",
                justifyContent: "center", alignItems: "center",
                paddingTop: "80px", boxSizing: "border-box",
            }}>
                <div ref={rowRef} style={{ display: "flex", gap: "20px", willChange: "transform" }}>
                    {projects.map((p, i) => (
                        <Arch key={p.id} p={p} i={i} w="16vw" h="72vh" />
                    ))}
                </div>

                <div ref={titleRef} style={{ marginTop: "40px", display: "flex", alignItems: "center", gap: "16px", color: "white", opacity: 0 }}>
                    <span style={{ fontSize: "2.5rem", opacity: 0.5 }}>[</span>
                    <h2 style={{ fontSize: "3rem", margin: 0, letterSpacing: "0.1em", fontWeight: 400 }}>OUR CLIENTS</h2>
                    <span style={{ fontSize: "2.5rem", opacity: 0.5 }}>]</span>
                </div>
            </div>
        </section>
    );
};

export default OurClients;