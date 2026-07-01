import { useState, useEffect } from "react";

const testimonials = [
    {
        id: 1,
        quote: "Bold, minimalist, and brilliantly executed. They transformed our vision into a structural reality that exceeded every expectation.",
        name: "Kabir S.",
        role: "Private Villa · Riyadh",
    },
    {
        id: 2,
        quote: "The design of our farmhouse has completely changed how we live. The 'bridge' entrance over the pool is a conversation starter for every guest, but for us, it's the transition to peace at the end of every day. The balance of open glass facades and private, shaded zones shows a deep understanding of how to live with nature in a modern way.",
        name: "Vikram & Meera K.",
        role: "Delhi LNC Farmhouse",
    },
    {
        id: 3,
        quote: "Building a home is usually a stressful journey, but the project management and clear communication from the start made all the difference. Their 'back-to-the-studs' approach to our renovation was thorough and professional. They have a rare ability to solve complex structural challenges without compromising on the minimalist aesthetic we were looking for.",
        name: "Siddharth M.",
        role: "Homeowner · Delhi",
    },
    {
        id: 4,
        quote: "From concept to handover, every detail was considered. The team's precision and calm under pressure made a complex build feel effortless.",
        name: "Layla A.",
        role: "Commercial Project · Jeddah",
    },
];

const Testimonials = () => {
    const [paused, setPaused] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // detect mobile, update on resize
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const loop = [...testimonials, ...testimonials];

    // responsive values
    const cardWidth = isMobile ? "82vw" : "32vw";
    const cardPadding = isMobile ? "32px 26px" : "48px 44px";
    const cardMinHeight = isMobile ? "auto" : "58vh";
    const quoteSize = isMobile ? "1rem" : "1.25rem";
    const headingSize = isMobile ? "2.6rem" : "4.5rem";
    const speed = isMobile ? "40s" : "60s";   // shorter loop on mobile (fewer cards visible)

    return (
        <section style={{ background: "#09090B", padding: isMobile ? "50px 0" : "80px 0", overflow: "hidden" }}>
            <style>{`
                @keyframes testimonialScroll {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
            `}</style>

            {/* header — stacks on mobile */}
            <div style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                alignItems: isMobile ? "flex-start" : "flex-end",
                gap: isMobile ? "16px" : "0",
                padding: "0 6%",
                marginBottom: isMobile ? "32px" : "50px",
            }}>
                <h2 style={{
                    fontSize: headingSize, margin: 0, lineHeight: 0.95,
                    fontFamily: "sans-serif", fontWeight: 300,
                }}>
                    <span style={{ display: "block", color: "#ffffff" }}>What They</span>
                    <span style={{ display: "block", color: "#5F5F60", fontStyle: "italic" }}>Say</span>
                </h2>
                <p style={{
                    maxWidth: isMobile ? "100%" : "320px",
                    textAlign: isMobile ? "left" : "right",
                    color: "rgba(255,255,255,0.45)",
                    fontSize: isMobile ? "0.85rem" : "0.95rem",
                    lineHeight: 1.5, margin: 0,
                }}>
                    Trusted by homeowners, developers, and design professionals worldwide.
                </p>
            </div>

            {/* auto-scrolling row */}
            <div style={{
                display: "flex",
                gap: isMobile ? "4vw" : "2vw",
                width: "max-content",
                animation: `testimonialScroll ${speed} linear infinite`,
                animationPlayState: paused ? "paused" : "running",
            }}>
                {loop.map((t, i) => (
                    <div
                        key={i}
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                        onTouchStart={() => setPaused(true)}
                        onTouchEnd={() => setPaused(false)}
                        style={{
                            flex: `0 0 ${cardWidth}`,
                            minHeight: cardMinHeight,
                            background: "#111113",
                            border: "1px solid rgba(255,255,255,0.06)",
                            borderRadius: "6px",
                            padding: cardPadding,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            boxSizing: "border-box",
                            cursor: "default",
                        }}
                    >
                        <p style={{
                            color: "rgba(255,255,255,0.9)",
                            fontSize: quoteSize,
                            lineHeight: 1.6, fontStyle: "italic", margin: 0,
                        }}>
                            <span style={{ opacity: 0.3, marginRight: "4px" }}>"</span>
                            {t.quote}
                            <span style={{ opacity: 0.3, marginLeft: "4px" }}>"</span>
                        </p>

                        <div style={{ marginTop: isMobile ? "24px" : "40px" }}>
                            <p style={{
                                color: "#ffffff", fontSize: "0.8rem",
                                letterSpacing: "0.15em", fontWeight: 600, margin: 0,
                            }}>{t.name.toUpperCase()}</p>
                            <p style={{
                                color: "rgba(255,255,255,0.4)", fontSize: "0.7rem",
                                letterSpacing: "0.15em", margin: "6px 0 0",
                            }}>{t.role.toUpperCase()}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;