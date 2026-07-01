import { useState, useEffect } from "react";
import contactBg from "../assets/a.jpg";   // swap for your background image

const Contact = ({ isOpen, onClose }) => {
    const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
    const [isMobile, setIsMobile] = useState(false);

    // detect mobile + update on resize
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const handleChange = (field, value) => setForm({ ...form, [field]: value });

    const handleSend = () => {
        console.log("Enquiry:", form);
        alert("Thank you — your enquiry has been sent!");
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(9,9,11,0.97)",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            overflow: "auto",
            animation: "fadeIn 0.4s ease",
        }}>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .zen-input {
                    width: 100%;
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                    color: white;
                    font-size: 1rem;
                    padding: 12px 0;
                    outline: none;
                    margin-bottom: 28px;
                    transition: border-color 0.3s ease;
                    box-sizing: border-box;
                }
                .zen-input:focus { border-color: rgba(255,255,255,0.7); }
                .zen-input::placeholder { color: rgba(255,255,255,0.35); }
            `}</style>

            {/* close button */}
            <button onClick={onClose} style={{
                position: "fixed", top: 24, right: 28, zIndex: 1001,
                background: "transparent", border: "none", color: "white",
                fontSize: "2rem", cursor: "pointer", lineHeight: 1,
            }}>×</button>

            {/* LEFT: info + image */}
            <div style={{
                flex: isMobile ? "none" : "1",
                minHeight: isMobile ? "35vh" : "100vh",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: isMobile ? "30px" : "0",
                padding: isMobile ? "50px 24px 30px" : "60px 50px",
                backgroundImage: `linear-gradient(rgba(9,9,11,0.6), rgba(9,9,11,0.85)), url(${contactBg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "white",
                boxSizing: "border-box",
            }}>
                <h1 style={{
                    fontSize: isMobile ? "2.2rem" : "4rem",
                    fontWeight: 300, letterSpacing: "0.2em", margin: 0,
                }}>ICAD</h1>

                <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "16px" : "20px" }}>
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 4px" }}>EMAIL</p>
                        <p style={{ margin: 0, fontSize: "0.95rem" }}>info@icad.com</p>
                    </div>
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 4px" }}>PHONE</p>
                        <p style={{ margin: 0, fontSize: "0.95rem" }}>+966 12 616 6771</p>
                    </div>
                    <div>
                        <p style={{ opacity: 0.4, fontSize: "0.7rem", letterSpacing: "0.2em", margin: "0 0 4px" }}>HEAD OFFICE</p>
                        <p style={{ margin: 0, fontSize: "0.95rem" }}>Sari Street, Al Khalediya, Jeddah</p>
                    </div>
                </div>
            </div>

            {/* RIGHT: form */}
            <div style={{
                flex: isMobile ? "none" : "1",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: isMobile ? "36px 24px 60px" : "60px 60px",
                color: "white",
                boxSizing: "border-box",
            }}>
                <h2 style={{ fontSize: isMobile ? "1.6rem" : "2.5rem", fontWeight: 300, margin: "0 0 36px" }}>
                    Let's talk about your project.
                </h2>

                <div style={{ display: "flex", gap: "20px", flexDirection: isMobile ? "column" : "row" }}>
                    <input
                        className="zen-input"
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                    />
                    <input
                        className="zen-input"
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                    />
                </div>

                <input
                    className="zen-input"
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                />

                <textarea
                    className="zen-input"
                    placeholder="Message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    style={{ resize: "none" }}
                />

                <button onClick={handleSend} style={{
                    marginTop: "20px",
                    alignSelf: isMobile ? "stretch" : "flex-start",
                    background: "white",
                    color: "#09090B",
                    border: "none",
                    padding: "14px 40px",
                    fontSize: "0.85rem",
                    letterSpacing: "0.2em",
                    cursor: "pointer",
                    borderRadius: "2px",
                    transition: "opacity 0.3s ease",
                }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = "0.8"}
                        onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
                >SEND MESSAGE</button>
            </div>
        </div>
    );
};

export default Contact;