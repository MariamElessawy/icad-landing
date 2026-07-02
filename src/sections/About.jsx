import { useEffect, useRef } from "react";
import Header from "./Header";

/**
 * ICAD — About page (Zenesis-style)
 *
 *  • Full-bleed photo hero with parallax
 *  • Two-column "Our Philosophy" with an image
 *  • PINNED finale: the section sticks in place while the photo cross-fades
 *    and the number/title change as you scroll.
 *
 * Performance (per the cheat sheet):
 *  - ONE passive scroll listener -> ONE requestAnimationFrame.
 *  - Parallax + image cross-fade + caption swap are written straight to refs.
 *    Zero setState on scroll -> zero re-render storm.
 *  - Only transform / opacity animate. prefers-reduced-motion respected.
 *
 * Place this file in src/sections/ (next to Header.jsx).
 *
 * IMAGES: the URLs below are architecture placeholders so it renders out of the
 * box. Swap them for your own renders -- ideally imports from ../assets:
 *   import heroImg from "../assets/about-hero.webp";  then use src / url(heroImg)
 */

const HERO_IMG = "https://loremflickr.com/1920/1080/architecture,house,modern?lock=7";
const PHILO_IMG = "https://loremflickr.com/1200/1500/architecture,concrete,minimal?lock=12";

const scope = [
    { id: "01", cat: "Architecture & Interiors", title: "Residential", desc: "Homes drawn around how you actually live — light, flow, and quiet detail.", img: "https://loremflickr.com/1920/1080/architecture,interior,house?lock=21" },
    { id: "02", cat: "Workplace & Retail", title: "Commercial", desc: "Environments engineered for ambition and daily use.", img: "https://loremflickr.com/1920/1080/architecture,office,building?lock=22" },
    { id: "03", cat: "F&B & Leisure", title: "Hospitality", desc: "Spaces where the atmosphere itself becomes the product.", img: "https://loremflickr.com/1920/1080/restaurant,interior,design?lock=23" },
    { id: "04", cat: "Specification", title: "Material Curation", desc: "Every surface specified to the millimetre — texture, tone, and tolerance.", img: "https://loremflickr.com/1920/1080/concrete,material,texture?lock=24" },
];

const About = ({ onEnquire }) => {
    const rootRef = useRef(null);
    const heroImgRef = useRef(null);
    const heroInnerRef = useRef(null);
    const trackRef = useRef(null);
    const layerRefs = useRef([]);
    const idxRef = useRef(null);
    const catRef = useRef(null);
    const titleRef = useRef(null);
    const descRef = useRef(null);
    const barRef = useRef(null);
    const lastIdx = useRef(0);

    const handleEnquire = onEnquire || (() => {});

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let ticking = false;

        const update = () => {
            const y = window.scrollY;

            if (!reduce) {
                if (heroImgRef.current) heroImgRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.1)`;
                if (heroInnerRef.current) {
                    const p = Math.min(y / 700, 1);
                    heroInnerRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
                    heroInnerRef.current.style.opacity = String(1 - p * 0.9);
                }
            }

            const track = trackRef.current;
            if (track) {
                const rect = track.getBoundingClientRect();
                const total = track.offsetHeight - window.innerHeight;
                const scrolled = Math.min(Math.max(-rect.top, 0), total);
                const progress = total > 0 ? scrolled / total : 0;
                const idx = Math.min(scope.length - 1, Math.floor(progress * scope.length));

                layerRefs.current.forEach((el, i) => {
                    if (el) el.style.opacity = i === idx ? "1" : "0";
                });
                if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

                if (idx !== lastIdx.current) {
                    lastIdx.current = idx;
                    const it = scope[idx];
                    if (idxRef.current) idxRef.current.textContent = it.id;
                    if (catRef.current) catRef.current.textContent = it.cat;
                    if (titleRef.current) titleRef.current.textContent = it.title;
                    if (descRef.current) descRef.current.textContent = it.desc;
                }
            }
            ticking = false;
        };

        const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
            }),
            { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
        );
        root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <div className="icad-about" ref={rootRef}>
            <style>{css}</style>
            <Header onEnquire={handleEnquire} />

            {/* ---------- HERO ---------- */}
            <section className="hero">
                <div className="hero-img" ref={heroImgRef} style={{ backgroundImage: `url(${HERO_IMG})` }} />
                <div className="hero-veil" />
                <span className="tick tick-tl">+</span>
                <span className="tick tick-tr">+</span>
                <div className="hero-inner" ref={heroInnerRef}>
                    <span className="mono hero-eyebrow">Studio ICAD — Est. 2014</span>
                    <h1 className="display hero-h1">ABOUT&nbsp;US</h1>
                    <span className="mono hero-sub">Design, drawn to the millimetre</span>
                </div>
                <span className="mono scrollcue">↓&nbsp;&nbsp;Scroll</span>
            </section>

            {/* ---------- PHILOSOPHY ---------- */}
            <section className="sec philo">
                <div className="wrap philo-grid">
                    <div className="philo-text">
                        <h2 className="h2 display reveal">Our Philosophy</h2>
                        <p className="lead reveal" style={{ transitionDelay: "80ms" }}>Welcome to ICAD.</p>
                        <div className="body reveal" style={{ transitionDelay: "140ms" }}>
                            <p>
                                At ICAD, we see design as a precision craft. Our mission is to take
                                your aspirations and translate them into spaces that feel both
                                balanced and bold — architecture that is as functional as it is
                                beautiful.
                            </p>
                            <p>
                                Founded on the belief that a building is only as good as the drawing
                                behind it, our studio explores the relationship between light,
                                volume, and material. We work closely with each client to understand
                                how a space needs to perform, so the result is a true reflection of
                                their identity.
                            </p>
                            <p className="closing">
                                At ICAD, your vision is the catalyst; our precision is the foundation.
                            </p>
                        </div>
                    </div>
                    <div className="philo-media reveal" style={{ transitionDelay: "120ms" }}>
                        <img src={PHILO_IMG} alt="Concrete architecture, light and shadow" loading="lazy" />
                    </div>
                </div>
            </section>

            {/*/!* ---------- PINNED PHOTO-SWAP ---------- *!/*/}
            {/*<section className="pin-track" ref={trackRef} style={{ height: `${scope.length * 90}vh` }}>*/}
            {/*    <div className="pin-stage">*/}
            {/*        {scope.map((it, i) => (*/}
            {/*            <div*/}
            {/*                key={it.id}*/}
            {/*                className="pin-layer"*/}
            {/*                ref={(el) => { layerRefs.current[i] = el; }}*/}
            {/*                style={{ backgroundImage: `url(${it.img})`, opacity: i === 0 ? 1 : 0 }}*/}
            {/*            />*/}
            {/*        ))}*/}
            {/*        <div className="pin-veil" />*/}

            {/*        <div className="pin-ui wrap">*/}
            {/*            <span className="mono pin-eyebrow">The Scope of Our Craft</span>*/}
            {/*            <div className="pin-row">*/}
            {/*                <span className="pin-idx display" ref={idxRef}>{scope[0].id}</span>*/}
            {/*                <div className="pin-copy">*/}
            {/*                    <span className="mono pin-cat" ref={catRef}>{scope[0].cat}</span>*/}
            {/*                    <h3 className="pin-title display" ref={titleRef}>{scope[0].title}</h3>*/}
            {/*                    <p className="pin-desc" ref={descRef}>{scope[0].desc}</p>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*            <div className="pin-bar"><span className="pin-bar-fill" ref={barRef} /></div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}

            {/* ---------- CTA ---------- */}
            <section className="sec cta">
                <span className="tick tick-c">+</span>
                <div className="wrap cta-in reveal">
                    <span className="mono">Start a Conversation</span>
                    <h2 className="h2 display cta-h">Have a site?<br />Bring us the drawing.</h2>
                    <p className="cta-sub">Tell us what you're building. We'll tell you how we'd draw it.</p>
                    <button className="btn" onClick={handleEnquire}>Get in Touch</button>
                </div>
            </section>

            {/* ---------- FOOTER ---------- */}
            <footer className="foot">
                <div className="wrap foot-in">
                    <span className="display foot-logo">ICAD</span>
                    <span className="mono">Architecture &amp; Interior Design Studio</span>
                    <span className="mono">© {new Date().getFullYear()} ICAD</span>
                </div>
            </footer>
        </div>
    );
};

const css = `
.icad-about{
  --bg:#09090B; --line:rgba(255,255,255,.12); --line-soft:rgba(255,255,255,.06);
  --text:#f4f4f5; --muted:rgba(255,255,255,.55); --faint:rgba(255,255,255,.34);
  background:var(--bg); color:var(--text);
  font-family:'Helvetica Neue',Arial,sans-serif; -webkit-font-smoothing:antialiased;
}
.icad-about *{ box-sizing:border-box; }
.icad-about .wrap{ width:100%; max-width:1200px; margin:0 auto; padding:0 5%; }
.icad-about .display{ font-family:'Coolvetica','Helvetica Neue',Arial,sans-serif; }
.icad-about .mono{
  font-family:'SFMono-Regular',ui-monospace,Menlo,Consolas,monospace;
  font-size:.72rem; letter-spacing:.26em; text-transform:uppercase; color:var(--faint);
}
.icad-about .reveal{ opacity:0; transform:translateY(26px);
  transition:opacity .85s cubic-bezier(.2,.7,.2,1), transform .85s cubic-bezier(.2,.7,.2,1); }
.icad-about .reveal.is-in{ opacity:1; transform:none; }
.icad-about .tick{ position:absolute; z-index:3; color:var(--faint); font:400 18px/1 monospace; pointer-events:none; }
.icad-about .tick-tl{ top:96px; left:5%; } .icad-about .tick-tr{ top:96px; right:5%; }
.icad-about .tick-c{ top:40px; left:50%; }

/* HERO */
.icad-about .hero{ position:relative; height:100vh; min-height:560px; overflow:hidden;
  display:flex; align-items:center; justify-content:center; text-align:center; }
.icad-about .hero-img{ position:absolute; inset:-8% 0; z-index:0; background-size:cover;
  background-position:center; transform:scale(1.1); will-change:transform; }
.icad-about .hero-veil{ position:absolute; inset:0; z-index:1;
  background:linear-gradient(180deg, rgba(9,9,11,.55) 0%, rgba(9,9,11,.35) 40%, rgba(9,9,11,.9) 100%); }
.icad-about .hero-inner{ position:relative; z-index:2; will-change:transform,opacity; padding:0 5%; }
.icad-about .hero-eyebrow{ display:block; margin-bottom:22px; color:rgba(255,255,255,.6); }
.icad-about .hero-h1{ margin:0; font-weight:700; letter-spacing:-.01em; line-height:.95;
  font-size:clamp(3.2rem,14vw,11rem); }
.icad-about .hero-sub{ display:block; margin-top:20px; color:rgba(255,255,255,.72); letter-spacing:.32em; }
.icad-about .scrollcue{ position:absolute; left:5%; bottom:26px; z-index:2; }

/* SECTION shell */
.icad-about .sec{ position:relative; padding:clamp(88px,13vh,168px) 0; }
.icad-about .h2{ font-weight:700; letter-spacing:-.01em; line-height:1.02;
  font-size:clamp(2rem,5vw,3.8rem); margin:0; }

/* PHILOSOPHY */
.icad-about .philo-grid{ display:grid; grid-template-columns:1fr 1fr; gap:64px; align-items:center; }
.icad-about .lead{ margin:22px 0 8px; font-size:1.2rem; font-weight:600; color:var(--text); }
.icad-about .body p{ color:var(--muted); line-height:1.85; font-size:1.02rem; margin:0 0 18px; max-width:46ch; }
.icad-about .body .closing{ color:var(--text); font-style:italic; }
.icad-about .philo-media{ position:relative; }
.icad-about .philo-media img{ width:100%; height:min(70vh,620px); object-fit:cover; border-radius:14px; display:block; }

/* PINNED PHOTO-SWAP */
.icad-about .pin-track{ position:relative; }
.icad-about .pin-stage{ position:sticky; top:0; height:100vh; overflow:hidden;
  display:flex; align-items:flex-end; }
.icad-about .pin-layer{ position:absolute; inset:0; background-size:cover; background-position:center;
  opacity:0; transition:opacity .7s ease; will-change:opacity; }
.icad-about .pin-veil{ position:absolute; inset:0;
  background:linear-gradient(180deg, rgba(9,9,11,.45) 0%, transparent 35%, rgba(9,9,11,.92) 100%); }
.icad-about .pin-ui{ position:relative; z-index:2; padding-bottom:9vh; }
.icad-about .pin-eyebrow{ display:block; margin-bottom:26px; color:rgba(255,255,255,.7); }
.icad-about .pin-row{ display:flex; align-items:flex-start; gap:32px; }
.icad-about .pin-idx{ font-size:clamp(3rem,9vw,7rem); font-weight:700; line-height:.8;
  color:rgba(255,255,255,.28); letter-spacing:-.02em; }
.icad-about .pin-cat{ display:block; color:rgba(255,255,255,.7); }
.icad-about .pin-title{ margin:10px 0 14px; font-weight:700; letter-spacing:-.01em;
  font-size:clamp(2rem,6vw,4.4rem); line-height:1; }
.icad-about .pin-desc{ margin:0; max-width:44ch; color:rgba(255,255,255,.75); line-height:1.7; }
.icad-about .pin-bar{ margin-top:34px; height:2px; background:rgba(255,255,255,.16); overflow:hidden; }
.icad-about .pin-bar-fill{ display:block; height:100%; width:100%; background:#fff;
  transform:scaleX(0); transform-origin:left; will-change:transform; }

/* CTA */
.icad-about .cta{ text-align:center; border-top:1px solid var(--line-soft); }
.icad-about .cta-in{ display:flex; flex-direction:column; align-items:center; }
.icad-about .cta-h{ margin:16px 0 0; }
.icad-about .cta-sub{ color:var(--muted); margin:22px 0 34px; max-width:40ch; line-height:1.7; }
.icad-about .btn{ background:#fff; color:#09090B; border:none; border-radius:2px; cursor:pointer;
  padding:15px 34px; font-size:.82rem; letter-spacing:.12em; text-transform:uppercase;
  transition:transform .25s ease, opacity .25s ease; }
.icad-about .btn:hover{ transform:translateY(-2px); opacity:.9; }

/* FOOTER */
.icad-about .foot{ border-top:1px solid var(--line); padding:44px 0; }
.icad-about .foot-in{ display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.icad-about .foot-logo{ font-size:1.5rem; font-weight:700; letter-spacing:.22em; }

.icad-about a:focus-visible, .icad-about button:focus-visible{ outline:2px solid #fff; outline-offset:3px; }

/* responsive */
@media (max-width:860px){
  .icad-about .philo-grid{ grid-template-columns:1fr; gap:36px; }
  .icad-about .philo-media img{ height:52vh; }
  .icad-about .pin-row{ flex-direction:column; gap:12px; }
  .icad-about .tick-tr{ display:none; }
  .icad-about .foot-in{ flex-direction:column; align-items:flex-start; }
}

/* reduced motion */
@media (prefers-reduced-motion:reduce){
  .icad-about .reveal{ opacity:1 !important; transform:none !important; transition:none !important; }
  .icad-about .hero-img, .icad-about .hero-inner{ transform:none !important; opacity:1 !important; }
  .icad-about .pin-layer{ transition:none; }
  .icad-about .btn:hover{ transform:none; }
}
`;

export default About;