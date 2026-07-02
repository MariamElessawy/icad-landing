import { useEffect, useRef } from "react";

const ScrollingText = () => {
    const sectionRef = useRef(null);
    const rowRef = useRef(null);

    useEffect(() => {
        let t = false;
        const onScroll = () => {
            if (t) return; t = true;
            requestAnimationFrame(() => {
                const el = sectionRef.current;
                if (el && rowRef.current) {
                    const rect = el.getBoundingClientRect();
                    const total = el.offsetHeight + window.innerHeight;
                    const scrolled = Math.min(Math.max(window.innerHeight - rect.top, 0), total);
                    const progress = total > 0 ? scrolled / total : 0;
                    // write transform directly to DOM — no setState, no re-render
                    rowRef.current.style.transform = `translate3d(-${progress * 20}%, 0, 0)`;
                }
                t = false;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <section ref={sectionRef} style={{ height: "35vh", background: "#09090B" }}>
            <div style={{
                position: "sticky",
                top: 0,
                height: "40vh",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
            }}>
                <div ref={rowRef} style={{
                    display: "flex",
                    whiteSpace: "nowrap",
                    willChange: "transform",
                }}>
                    {["SELECTED WORKS", "SELECTED WORKS", "SELECTED WORKS", "SELECTED WORKS"].map((word, i) => (
                        <span key={i} style={{ display: "flex", alignItems: "center" }}>
                            <span style={{
                                fontSize: "clamp(4rem, 14vw, 12rem)",
                                fontWeight: 800,
                                color: "#1c1c1f",
                                lineHeight: 1,
                                fontFamily: "sans-serif",
                            }}>{word}</span>
                            <span style={{ color: "#444", fontSize: "clamp(1.5rem, 4vw, 3rem)", margin: "0 40px" }}>+</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ScrollingText;