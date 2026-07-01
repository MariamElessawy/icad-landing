import { useState, useEffect } from "react";
import footerBg from "../assets/b.jpg";   // swap for your background image

const Footer = ({ onEnquire }) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    return (
        <>
            {/* ===== HAVE A VISION CTA ===== */}
            <section style={{
                position: "relative",
                minHeight: isMobile ? "60vh" : "80vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: isMobile ? "60px 24px" : "100px 40px",
                backgroundImage: `linear-gradient(rgba(9,9,11,0.4), rgba(9,9,11,0.55)), url(${footerBg})`,                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "white",
                boxSizing: "border-box",
            }}>
                <p style={{
                    letterSpacing: "0.3em",
                    fontSize: isMobile ? "0.65rem" : "0.75rem",
                    opacity: 0.5,
                    margin: "0 0 20px",
                }}>START A CONVERSATION</p>

                <h2 style={{
                    fontSize: isMobile ? "2.8rem" : "5rem",
                    fontWeight: 300,
                    margin: "0 0 24px",
                    lineHeight: 1,
                }}>Have a Vision?</h2>

                <p style={{
                    maxWidth: "480px",
                    fontSize: isMobile ? "0.95rem" : "1.1rem",
                    lineHeight: 1.6,
                    opacity: 0.7,
                    margin: "0 0 40px",
                }}>
                    We craft architectural and infrastructure projects with intention. Let's bring yours to life.
                </p>

                <button onClick={onEnquire} style={{
                    background: "white",
                    color: "#09090B",
                    border: "none",
                    padding: isMobile ? "14px 36px" : "16px 48px",
                    fontSize: "0.8rem",
                    letterSpacing: "0.2em",
                    cursor: "pointer",
                    borderRadius: "2px",
                    transition: "opacity 0.3s ease",
                }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = "0.8"}
                        onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                >GET IN TOUCH</button>
            </section>

            {/* ===== MAIN FOOTER ===== */}
            <footer style={{
                background: "#09090B",
                color: "white",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                padding: isMobile ? "50px 24px 30px" : "80px 5% 40px",
            }}>
                {/* big logo */}
                <h1 style={{
                    fontSize: isMobile ? "3rem" : "6rem",
                    fontWeight: 300,
                    letterSpacing: "0.15em",
                    margin: "0 0 50px",
                }}>ICAD</h1>

                {/* columns */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
                    gap: isMobile ? "32px 20px" : "40px",
                    marginBottom: "50px",
                }}>
                    {/* Location */}
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 12px" }}>LOCATION</p>
                        <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.85 }}>
                            Sari Street, Al Khalediya District, Jeddah, Saudi Arabia
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 12px" }}>CONTACT</p>
                        <p style={{ margin: "0 0 6px", fontSize: "0.9rem", opacity: 0.85 }}>info@icad.com</p>
                        <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.85 }}>+966 12 616 6771</p>
                    </div>

                    {/* Studio / links */}
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 12px" }}>COMPANY</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            {["Services", "References", "About Us", "Careers"].map((link) => (
                                <a key={link} href="#" style={{
                                    color: "rgba(255,255,255,0.85)",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    transition: "opacity 0.2s ease",
                                }}
                                   onMouseOver={(e) => e.currentTarget.style.opacity = "0.5"}
                                   onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                                >{link}</a>
                            ))}
                        </div>
                    </div>

                    {/* Connect / social */}
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 12px" }}>CONNECT</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            {["LinkedIn", "Instagram", "Twitter", "YouTube"].map((link) => (
                                <a key={link} href="#" style={{
                                    color: "rgba(255,255,255,0.85)",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    transition: "opacity 0.2s ease",
                                }}
                                   onMouseOver={(e) => e.currentTarget.style.opacity = "0.5"}
                                   onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                                >{link}</a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* bottom bar */}
                <div style={{
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    paddingTop: "24px",
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    gap: isMobile ? "12px" : "0",
                    alignItems: isMobile ? "flex-start" : "center",
                }}>
                    <p style={{ margin: 0, fontSize: "0.75rem", opacity: 0.4 }}>
                        © ICAD Innovative Contractors for Advanced Dimensions, 2026. All Rights Reserved.
                    </p>
                    <a href="#" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: "0.75rem" }}>
                        Privacy Policy
                    </a>
                </div>
            </footer>
        </>
    );
};

export default Footer;