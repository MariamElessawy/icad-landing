// const modules = import.meta.glob("../assets/clientlogo/*.png", { eager: true });
// const logos = Object.keys(modules).sort().map((key) => modules[key].default);
//
// const ClientLogos = () => {
//     // split all logos into 4 rows
//     const rows = [[], [], [], []];
//     logos.forEach((logo, i) => rows[i % 4].push(logo));
//
//     return (
//         <section style={{ background: "#fff", padding: "80px 0", overflow: "hidden" }}>
//             <style>{`
//                 @keyframes rowLeft  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
//                 @keyframes rowRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
//                 .lrow:hover { animation-play-state: paused; }
//                 .lcell img {
//                     max-width: 100%; max-height: 100%;
//                     object-fit: contain;
//                     filter: grayscale(100%);
//                     opacity: 0.55;
//                     transition: all 0.13s ease;
//                 }
//                 .lcell:hover img { filter: grayscale(0%); opacity: 1; }
//             `}</style>
//
//             {/* heading */}
//             <div style={{ textAlign: "center", marginBottom: "55px", padding: "0 6%" }}>
//                 <p style={{ letterSpacing: "0.4em", fontSize: "0.7rem", color: "#999", margin: "0 0 16px" }}>
//                     TRUSTED BY
//                 </p>
//                 <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, color: "#111", margin: 0 }}>
//                     Our Clients
//                 </h2>
//             </div>
//
//             {/* 4 moving rows, alternating direction */}
//             <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
//                 {rows.map((rowLogos, r) => (
//                     <div key={r} style={{ overflow: "hidden", width: "100%" }}>
//                         <div className="lrow" style={{
//                             display: "flex",
//                             width: "max-content",
//                             animation: `${r % 2 === 0 ? "rowLeft" : "rowRight"} ${190 + r * 15}s linear infinite`,
//                             willChange: "transform",
//                         }}>
//                             {[...rowLogos, ...rowLogos].map((logo, i) => (
//                                 <div key={i} className="lcell" style={{
//                                     flex: "0 0 auto",
//                                     width: "150px",
//                                     height: "80px",
//                                     margin: "0 12px",
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     background: "#fafafa",
//                                     borderRadius: "8px",
//                                     padding: "16px",
//                                     boxSizing: "border-box",
//                                 }}>
//                                     <img src={logo} alt="" loading="lazy" />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };
//
// export default ClientLogos;