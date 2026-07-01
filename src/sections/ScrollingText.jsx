import { useEffect, useRef, useState } from "react";

const ScrollingText = () => {
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            // start counting when the section ENTERS the bottom of the screen,
            // finish when it LEAVES the top — full travel across the viewport
            const total = el.offsetHeight + window.innerHeight
            const scrolled = Math.min(Math.max(window.innerHeight - rect.top, 0), total)
            setProgress(total > 0 ? scrolled / total : 0);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll(); // run once on load
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        // tall section = scroll room. Bigger = slower scroll.
        <section ref={sectionRef} style={{ height: "60vh", background: "#09090B"}}>
            {/* sticky stage that pins while you scroll */}
            <div style={{
                position: "sticky",
                top: 0,
                height: "40vh",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
            }}>
                {/* the row slides left based on progress. Lower multiplier = slower travel. */}
                <div style={{
                    display: "flex",
                    whiteSpace: "nowrap",
                    transform: `translateX(-${progress * 20}%)`,
                    transition: "transform 0.1s linear",
                }}>
                    {["SELECTED WORKS", "SELECTED WORKS", "SELECTED WORKS", "SELECTED WORKS"].map((word, i) => (
                        <span key={i} style={{ display: "flex", alignItems: "center" }}>
                            <span style={{
                                fontSize: "12rem",
                                fontWeight: 800,
                                color: "#1c1c1f",
                                lineHeight: 1,
                                fontFamily: "sans-serif",
                            }}>{word}</span>
                            <span style={{ color: "#444", fontSize: "3rem", margin: "0 40px" }}>+</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ScrollingText;