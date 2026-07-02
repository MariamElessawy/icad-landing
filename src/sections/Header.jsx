import { useState, useEffect } from "react";
import icadLogo from "../assets/icad.webp";
import { useNavigate } from "react-router";

const Header = ({ onEnquire }) => {
    const [isMobile, setIsMobile] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    // add a background once you scroll past the hero
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
        { label: "Projects", path: "/projects" },
        { label: "About Us", path: "/about" },
        { label: "Services", path: "/services" },
    ];

    return (
        <header style={{
            position: "fixed",
            top: 0, left: 0,
            width: "100%",
            zIndex: 500,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isMobile ? "18px 24px" : "24px 5%",
            boxSizing: "border-box",
            background: scrolled ? "rgba(9,9,11,0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(8px)" : "none",
            transition: "background 0.4s ease",
        }}>
            {/* logo → home */}
            <a onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                <img
                    src={icadLogo}
                    alt="ICAD"
                    style={{
                        height: isMobile ? "28px" : "36px",
                        width: "auto",
                        display: "block",
                    }}
                />
            </a>

            {/* DESKTOP nav */}
            {!isMobile && (
                <nav style={{ display: "flex", alignItems: "center", gap: "40px" }}>
                    {links.map((link) => (
                        <a key={link.label}
                           onClick={() => navigate(link.path)}
                           style={{
                               color: "white",
                               textDecoration: "none",
                               fontSize: "0.85rem",
                               letterSpacing: "0.1em",
                               opacity: 0.85,
                               cursor: "pointer",
                               transition: "opacity 0.2s ease",
                           }}
                           onMouseOver={(e) => e.currentTarget.style.opacity = "0.5"}
                           onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                        >{link.label}</a>
                    ))}
                    <button onClick={onEnquire} style={{
                        background: "white",
                        color: "#09090B",
                        border: "none",
                        padding: "10px 24px",
                        fontSize: "0.8rem",
                        letterSpacing: "0.1em",
                        cursor: "pointer",
                        borderRadius: "2px",
                    }}>Get in Touch</button>
                </nav>
            )}

            {/* MOBILE hamburger — only toggles the menu */}
            {isMobile && (
                <button onClick={() => setMenuOpen(!menuOpen)} style={{
                    background: "transparent", border: "none", cursor: "pointer",
                    display: "flex", flexDirection: "column", gap: "5px", padding: "4px",
                }}>
                    <span style={{ width: "24px", height: "2px", background: "white", transition: "0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
                    <span style={{ width: "24px", height: "2px", background: "white", opacity: menuOpen ? 0 : 1 }} />
                    <span style={{ width: "24px", height: "2px", background: "white", transition: "0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
                </button>
            )}

            {/* MOBILE menu dropdown */}
            {isMobile && menuOpen && (
                <div style={{
                    position: "fixed",
                    top: "60px", left: 0,
                    width: "100%",
                    background: "rgba(9,9,11,0.97)",
                    display: "flex",
                    flexDirection: "column",
                    padding: "24px",
                    gap: "20px",
                    boxSizing: "border-box",
                    animation: "slideDown 0.3s ease",
                }}>
                    <style>{`@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
                    {links.map((link) => (
                        <a key={link.label}
                           onClick={() => { setMenuOpen(false); navigate(link.path); }}
                           style={{
                               color: "white", textDecoration: "none",
                               fontSize: "1.1rem", letterSpacing: "0.1em", cursor: "pointer",
                           }}>{link.label}</a>
                    ))}
                    <button onClick={() => { setMenuOpen(false); onEnquire(); }} style={{
                        background: "white", color: "#09090B", border: "none",
                        padding: "14px", fontSize: "0.85rem", letterSpacing: "0.1em",
                        cursor: "pointer", borderRadius: "2px", marginTop: "8px",
                    }}>Get in Touch</button>
                </div>
            )}
        </header>
    );
};

export default Header;