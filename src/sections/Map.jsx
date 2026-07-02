import { useState, useMemo, useEffect } from "react";

const TILE_W = 70, TILE_H = 35, GAP = 1.5;

const offices = [
    { id: 1,  city: "Jeddah",     country: "Saudi Arabia",   label: "HEAD OFFICE",        address: "Sari Street, Al Khalediya District, 101 Building, Jeddah 21391", phone: "+966 12 616 6771", cell: [2, 2], h: 110 },
    { id: 2,  city: "Riyadh",     country: "Saudi Arabia",   label: "RIYADH OFFICE",      address: "At Taawun Building, No. 2560, Riyadh 12475", cell: [4, 1], h: 70 },
    { id: 3,  city: "Dammam",     country: "Saudi Arabia",   label: "DAMMAM OFFICE",      address: "Al Amir Mohammed Ibn Fahd Road, Building 6564, Dammam", cell: [5, 3], h: 58 },
    { id: 4,  city: "Dubai",      country: "UAE",            label: "UAE - DUBAI",        address: "Motor City, Control Tower, Unit 1104, Dubai", phone: "+971 43 279 300", cell: [1, 4], h: 78 },
    { id: 5,  city: "Abu Dhabi",  country: "UAE",            label: "UAE - ABU DHABI",    address: "Khalifa Park, Emirates NBD Building, Unit 501", cell: [3, 4], h: 54 },
    { id: 6,  city: "Sharjah",    country: "UAE",            label: "UAE - SHARJAH",      address: "Airport Road, SAIF Zone, Sharjah Airport", cell: [0, 2], h: 60 },
    { id: 7,  city: "London",     country: "United Kingdom", label: "UK OFFICE",          address: "73 Brook Street, 2nd Floor, London W1K 4HX", cell: [4, 5], h: 66 },
    { id: 8,  city: "Cyprus",     country: "Cyprus",         label: "CYPRUS OFFICE",      address: "Dikomou 12, Agora Court, Office 104, Kiti 7550", cell: [6, 1], h: 48 },
    { id: 9,  city: "Morocco",    country: "Morocco",        label: "MOROCCO OFFICE",     address: "Rue 38, Lot 29, Hay El Baraka 2, Casablanca", cell: [1, 1], h: 52 },
    { id: 10, city: "Noida",      country: "India",          label: "INDIA - NOIDA",      address: "Sector 135, Assotech Business Cresterra, Noida 201305", cell: [6, 4], h: 72 },
    { id: 11, city: "Malappuram", country: "India",          label: "INDIA - MALAPPURAM", address: "Maranchery Panchayath, Door 3/261, Kerala 679584", cell: [2, 6], h: 50 },
];

const iso = (c, r) => ({ x: (c - r) * (TILE_W / 2) * GAP, y: (c + r) * (TILE_H / 2) * GAP });
const center = (c, r) => { const p = iso(c, r); return { cx: p.x, cy: p.y }; };

const polys = (c, r, H) => {
    const { cx, cy } = center(c, r);
    const hw = TILE_W / 2, hh = TILE_H / 2;
    const roof  = [[cx, cy - hh - H], [cx + hw, cy - H], [cx, cy + hh - H], [cx - hw, cy - H]];
    const left  = [[cx - hw, cy], [cx, cy + hh], [cx, cy + hh - H], [cx - hw, cy - H]];
    const right = [[cx, cy + hh], [cx + hw, cy], [cx + hw, cy - H], [cx, cy + hh - H]];
    return { roof, left, right, cx, cy };
};
const toPts = (a) => a.map((p) => p.join(",")).join(" ");

const Map = () => {
    const [active, setActive] = useState(offices[0]);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const fillers = useMemo(() => {
        const used = new Set(offices.map((o) => o.cell.join("-")));
        const list = [];
        for (let c = 0; c <= 6; c++)
            for (let r = 0; r <= 6; r++) {
                const key = `${c}-${r}`;
                if (!used.has(key) && (c + r) % 2 === 0) list.push({ cell: [c, r], h: 14 + ((c * 7 + r * 13 + 40) % 26) });
            }
        return list;
    }, []);

    const trees = useMemo(() => {
        const used = new Set([...offices, ...fillers].map((o) => o.cell.join("-")));
        const list = [];
        for (let c = 0; c <= 6; c++)
            for (let r = 0; r <= 6; r++)
                if (!used.has(`${c}-${r}`) && (c * 3 + r) % 3 === 0) list.push({ cell: [c, r] });
        return list;
    }, [fillers]);

    const roads = useMemo(() => {
        const strips = [];
        const halfRoad = 9;
        for (let c = -0.5; c <= 6.5; c += 2) {
            const a = iso(c, -0.5), b = iso(c, 6.5);
            strips.push({ a, b, key: `v${c}` });
        }
        for (let r = -0.5; r <= 6.5; r += 2) {
            const a = iso(-0.5, r), b = iso(6.5, r);
            strips.push({ a, b, key: `h${r}` });
        }
        return { strips, halfRoad };
    }, []);

    const viewBox = useMemo(() => {
        let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
        [...fillers, ...offices].forEach((b) => {
            const { roof, left, right } = polys(b.cell[0], b.cell[1], b.h + 60);
            [...roof, ...left, ...right].forEach(([x, y]) => {
                minX = Math.min(minX, x); maxX = Math.max(maxX, x);
                minY = Math.min(minY, y); maxY = Math.max(maxY, y);
            });
        });
        const pad = isMobile ? 10 : 50;
        return `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`;
    }, [fillers, isMobile]);

    const Tree = ({ c, r }) => {
        const { cx, cy } = center(c, r);
        return (
            <g>
                <ellipse cx={cx} cy={cy + 2} rx="9" ry="4" fill="rgba(0,0,0,0.25)" />
                <rect x={cx - 1.5} y={cy - 9} width="3" height="9" fill="#3a2c1e" />
                <polygon points={`${cx},${cy - 26} ${cx + 9},${cy - 9} ${cx - 9},${cy - 9}`} fill="#3a6b45" />
                <polygon points={`${cx},${cy - 26} ${cx + 9},${cy - 9} ${cx},${cy - 9}`} fill="#2c5236" />
            </g>
        );
    };

    const Building = ({ b, isOffice }) => {
        const on = isOffice && active.id === b.id;
        const H = on ? b.h + 18 : b.h;
        const { roof, left, right, cx, cy } = polys(b.cell[0], b.cell[1], H);
        const colors = on
            ? { roof: "#f5c451", left: "#dba43e", right: "#bd852f", win: "#fff4d6" }
            : isOffice
                ? { roof: "#5f6775", left: "#454c59", right: "#333944", win: "#7c8595" }
                : { roof: "#2b2e37", left: "#20232b", right: "#16181f", win: "#33373f" };
        const wins = [];
        const rows = Math.max(2, Math.floor(H / 24));
        for (let ry = 0; ry < rows; ry++)
            for (let col = 0; col < 2; col++) {
                const t = 0.28 + col * 0.34;
                const wx = cx - TILE_W / 2 + (TILE_W / 2) * t;
                const wy = cy - 14 - ry * 24 + (TILE_H / 2) * t;
                wins.push(<rect key={`${ry}-${col}`} x={wx - 2.5} y={wy - 3} width="5" height="6" fill={colors.win} opacity="0.85" transform={`skewY(26.57 ${wx} ${wy})`} />);
            }
        return (
            <g onMouseEnter={isOffice ? () => setActive(b) : undefined} onClick={isOffice ? () => setActive(b) : undefined} style={{ cursor: isOffice ? "pointer" : "default" }}>
                <polygon points={toPts(right)} fill={colors.right} />
                <polygon points={toPts(left)} fill={colors.left} />
                {(isOffice || b.h > 20) && wins}
                <polygon points={toPts(roof)} fill={colors.roof} stroke={on ? "#fff2cc" : "rgba(255,255,255,0.04)"} strokeWidth={on ? "1" : "0.5"} />
                {on && (<>
                    <line x1={cx} y1={cy - H} x2={cx} y2={cy - H - 26} stroke="#f5c451" strokeWidth="1" />
                    <circle cx={cx} cy={cy - H - 26} r="2.5" fill="#f5c451" />
                </>)}
            </g>
        );
    };

    const sortedFillers = [...fillers].sort((a, b) => (a.cell[0] + a.cell[1]) - (b.cell[0] + b.cell[1]));
    const sortedOffices = offices.filter((o) => o.id !== active.id).sort((a, b) => (a.cell[0] + a.cell[1]) - (b.cell[0] + b.cell[1]));

    return (
        <section style={{ background: "#0c0c11", color: "white", padding: isMobile ? "60px 5%" : "90px 5%", overflow: "hidden" }}>
            <div style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                flexWrap: "wrap",
                gap: isMobile ? "24px" : "40px",
                alignItems: "center",
                justifyContent: "center",
                maxWidth: "1300px",
                margin: "0 auto",
            }}>
                {/* CITY */}
                <div style={{ flex: "1 1 640px",

                    minWidth: "280px", width: "100%", order: isMobile ? 2 : 1 }}>
                    <svg viewBox={viewBox} style={{
                        width: "100%",
                        height: "auto",
                        maxHeight: isMobile ? "50vh" : "none",   // ← caps it on mobile
                        overflow: "visible",
                        display: "block",
                    }}>
                        <g>
                            {roads.strips.map((s) => (
                                <g key={s.key}>
                                    <line x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke="#1a1c22" strokeWidth={roads.halfRoad * 2} strokeLinecap="round" />
                                    <line x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke="#f5c451" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.4" />
                                </g>
                            ))}
                        </g>

                        {sortedFillers.map((b, i) => <Building key={`f${i}`} b={b} isOffice={false} />)}
                        {trees.map((t, i) => <Tree key={`t${i}`} c={t.cell[0]} r={t.cell[1]} />)}
                        {sortedOffices.map((b) => <Building key={b.id} b={b} isOffice={true} />)}
                        <Building b={active} isOffice={true} />

                        {roads.strips.slice(0, 6).map((s, i) => {
                            const path = `M ${s.a.x} ${s.a.y} L ${s.b.x} ${s.b.y}`;
                            return (
                                <g key={`car${i}`}>
                                    <animateMotion dur={`${10 + i * 2}s`} repeatCount="indefinite" path={path} rotate="auto" begin={`${i * 1.5}s`} />
                                    <rect x="-6" y="-3.5" width="12" height="7" rx="2" fill="#e03b3b" />
                                    <rect x="-3" y="-2.5" width="5" height="5" rx="1" fill="#ffd0d0" opacity="0.8" />
                                    <circle cx="4.5" cy="0" r="1" fill="#fff4c0" />
                                </g>
                            );
                        })}
                    </svg>
                </div>

                {/* INFO */}
                <div style={{ flex: "1 1 300px", minWidth: "260px", maxWidth: isMobile ? "100%" : "400px", width: "100%", order: isMobile ? 1 : 2 }}>
                    <p style={{ letterSpacing: "0.6em", fontSize: "0.6rem", opacity: 0.5, margin: "0 0 16px" }}>GLOBAL PRESENCE</p>
                    <h2 style={{ fontSize: "clamp(2.4rem, 4.5vw, 4rem)", margin: "0 0 30px", lineHeight: 0.95, fontFamily: "sans-serif", fontWeight: 300 }}>
                        <span style={{ display: "block", color: "#ffffff" }}>Where We</span>
                        <span style={{ display: "block", color: "#5F5F60", fontStyle: "italic" }}>Operate</span>
                    </h2>

                    <div style={{ background: "transparent", borderLeft: "1px solid rgba(255,255,255,0.15)", padding: "4px 0 4px 28px", marginBottom: "28px" }}>
                        <p style={{ letterSpacing: "0.3em", fontSize: "0.6rem", opacity: 0.45, margin: "0 0 10px" }}>{active.label}</p>
                        <h3 style={{ fontSize: "2rem", margin: "0 0 2px", fontWeight: 300, lineHeight: 1 }}>
                            <span style={{ color: "#fff" }}>{active.city}</span>
                        </h3>
                        <p style={{ fontSize: "0.8rem", color: "#5F5F60", margin: "0 0 20px", letterSpacing: "0.1em", fontStyle: "italic" }}>{active.country}</p>
                        <p style={{ fontSize: "0.6rem", opacity: 0.4, letterSpacing: "0.25em", margin: "0 0 6px" }}>ADDRESS</p>
                        <p style={{ fontSize: "0.9rem", lineHeight: 1.65, opacity: 0.85, margin: active.phone ? "0 0 18px" : 0, fontWeight: 300 }}>{active.address}</p>
                        {active.phone && (<>
                            <p style={{ fontSize: "0.6rem", opacity: 0.4, letterSpacing: "0.25em", margin: "0 0 6px" }}>PHONE</p>
                            <p style={{ fontSize: "0.9rem", opacity: 0.85, margin: 0, fontWeight: 300 }}>{active.phone}</p>
                        </>)}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {offices.map((o) => (
                            <button key={o.id} onMouseEnter={() => setActive(o)} onClick={() => setActive(o)}
                                    style={{
                                        background: active.id === o.id ? "#f5c451" : "transparent",
                                        color: active.id === o.id ? "#0c0c11" : "rgba(255,255,255,0.6)",
                                        border: `1px solid ${active.id === o.id ? "#f5c451" : "rgba(255,255,255,0.2)"}`,
                                        padding: "5px 10px", fontSize: "0.6rem", letterSpacing: "0.1em",
                                        cursor: "pointer", borderRadius: "2px", transition: "all 0.3s ease",
                                    }}>
                                {o.city.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Map;