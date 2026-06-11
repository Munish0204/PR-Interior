import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

// ── Data ──────────────────────────────────────────────
const whyCards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Tailored Spaces",
    desc: "Every project begins with listening. We design around your life, not a template.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: "On-Time Delivery",
    desc: "Precise timelines, zero surprises. Your space is ready when we say it will be.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z"/>
      </svg>
    ),
    title: "Award-Winning Design",
    desc: "Recognised for excellence in residential and commercial interiors across South India.",
  },
];

const services = [
  {
    number: "01",
    title: "Residential Design",
    desc: "Living rooms, bedrooms, kitchens — every corner of your home, considered.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    number: "02",
    title: "Commercial Interiors",
    desc: "Offices, studios, and retail spaces built around how people actually work.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    number: "03",
    title: "Kitchen & Dining",
    desc: "Functional beauty — stone, steel, and light in perfect agreement.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
  },
];

const stats = [
  { value: "150+", label: "Projects Completed" },
  { value: "80+",  label: "Happy Clients" },
  { value: "14",   label: "Years of Craft" },
  { value: "5★",   label: "Client Rating" },
];

const testimonials = [
  {
    quote: "PR Interior transformed our apartment into something we never thought possible. Every detail was intentional.",
    name: "Ananya Krishnan",
    role: "Homeowner, Chennai",
    initials: "AK",
  },
  {
    quote: "The team understood our brand immediately. Our studio now feels like an extension of our work.",
    name: "Rajan Mehta",
    role: "Founder, Studio Mehta",
    initials: "RM",
  },
  {
    quote: "On time, on budget, and more beautiful than we imagined. I'd recommend them without hesitation.",
    name: "Divya Nair",
    role: "Director, Nair Residences",
    initials: "DN",
  },
];

// ── Component ─────────────────────────────────────────
function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500&display=swap');

        .hf { font-family: 'Cormorant Garamond', serif; }
        .bf { font-family: 'Inter', sans-serif; }

        /* ── Scroll reveal ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .reveal { animation: fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.13s; }
        .d3 { animation-delay: 0.21s; }
        .d4 { animation-delay: 0.29s; }

        /* ── Section label ── */
        .section-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9a96e;
          display: block;
          margin-bottom: 0.75rem;
        }

        /* ── Why cards ── */
        .why-card {
          background: white;
          border: 1px solid rgba(0,0,0,0.07);
          border-radius: 4px;
          padding: 2.2rem 2rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: default;
        }
        .why-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0%; height: 2px;
          background: #c9a96e;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }
        .why-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.08);
          border-color: rgba(201,169,110,0.25);
        }
        .why-card:hover::after { width: 100%; }
        .why-icon {
          color: #c9a96e;
          margin-bottom: 1.2rem;
          transition: transform 0.3s ease;
        }
        .why-card:hover .why-icon { transform: scale(1.12); }

        /* ── Service cards ── */
        .service-card {
          position: relative;
          overflow: hidden;
          border-radius: 4px;
          cursor: pointer;
          background: #111;
        }
        .service-card img {
          width: 100%; height: 320px;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4,0,0.2,1), filter 0.4s ease;
          filter: brightness(0.55);
          display: block;
        }
        .service-card:hover img {
          transform: scale(1.06);
          filter: brightness(0.38);
        }
        .service-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2rem;
        }
        .service-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.5rem;
          font-weight: 700;
          color: rgba(201,169,110,0.18);
          line-height: 1;
          position: absolute;
          top: 1.5rem; right: 1.5rem;
          transition: color 0.3s ease;
        }
        .service-card:hover .service-num { color: rgba(201,169,110,0.4); }
        .service-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: white;
          margin-bottom: 0.5rem;
          transform: translateY(4px);
          transition: transform 0.3s ease;
        }
        .service-desc {
          font-family: 'Inter', sans-serif;
          font-size: 0.82rem;
          font-weight: 300;
          color: rgba(255,255,255,0);
          max-width: 280px;
          line-height: 1.7;
          transition: color 0.35s ease, transform 0.35s ease;
          transform: translateY(8px);
        }
        .service-card:hover .service-title { transform: translateY(0); }
        .service-card:hover .service-desc {
          color: rgba(255,255,255,0.65);
          transform: translateY(0);
        }
        .service-line {
          width: 0; height: 1px;
          background: #c9a96e;
          margin-bottom: 0.8rem;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }
        .service-card:hover .service-line { width: 40px; }

        /* ── Stat counter ── */
        .stat-item {
          text-align: center;
          position: relative;
          padding: 2rem 1rem;
          transition: transform 0.3s ease;
        }
        .stat-item::after {
          content: '';
          position: absolute;
          right: 0; top: 50%;
          transform: translateY(-50%);
          width: 1px; height: 50px;
          background: rgba(255,255,255,0.1);
        }
        .stat-item:last-child::after { display: none; }
        .stat-item:hover { transform: translateY(-4px); }
        .stat-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.8rem;
          font-weight: 700;
          color: white;
          line-height: 1;
          transition: color 0.3s ease;
        }
        .stat-item:hover .stat-value { color: #c9a96e; }
        .stat-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          font-weight: 400;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-top: 0.6rem;
        }

        /* ── Testimonial cards ── */
        .testi-card {
          background: white;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 4px;
          padding: 2.2rem;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .testi-card::before {
          content: '"';
          font-family: 'Cormorant Garamond', serif;
          font-size: 6rem;
          color: rgba(201,169,110,0.12);
          position: absolute;
          top: -0.5rem; left: 1.5rem;
          line-height: 1;
          pointer-events: none;
        }
        .testi-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.09);
        }
        .testi-avatar {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c9a96e, #a07840);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          color: white;
          flex-shrink: 0;
        }

        /* ── CTA section ── */
        .cta-btn {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 14px 40px;
          border-radius: 2px;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.25s ease;
          display: inline-block;
          text-decoration: none;
        }
        .cta-btn:hover { transform: translateY(-2px); opacity: 0.88; }
        .cta-btn-outline {
          border: 1px solid rgba(255,255,255,0.35);
          color: rgba(255,255,255,0.75);
          background: transparent;
          transition: border-color 0.3s, color 0.3s, transform 0.2s;
        }
        .cta-btn-outline:hover {
          border-color: white;
          color: white;
          transform: translateY(-2px);
        }

        /* ── Process steps ── */
        .process-step {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          padding: 1.8rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          transition: background 0.25s;
          cursor: default;
        }
        .process-step:last-child { border-bottom: none; }
        .process-step:hover { padding-left: 8px; transition: padding-left 0.3s ease; }
        .process-step-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 700;
          color: rgba(201,169,110,0.3);
          line-height: 1;
          min-width: 48px;
          transition: color 0.3s;
        }
        .process-step:hover .process-step-num { color: #c9a96e; }
      `}</style>

      <Navbar />
      <Hero />

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: "96px 0", background: "#fafaf8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <span className="section-label">Why PR Interior</span>
            <h2 className="hf" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, color: "#0a0a0a", marginBottom: "1rem" }}>
              Design Is Never Just Decoration
            </h2>
            <p className="bf" style={{ color: "rgba(0,0,0,0.45)", maxWidth: "480px", margin: "0 auto", fontSize: "0.95rem", lineHeight: 1.8, fontWeight: 300 }}>
              We build spaces that work — for the way you live, rest, and gather.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {whyCards.map((c, i) => (
              <div key={i} className={`why-card reveal d${i + 1}`}>
                <div className="why-icon">{c.icon}</div>
                <h3 className="hf" style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.6rem", color: "#0a0a0a" }}>{c.title}</h3>
                <p className="bf" style={{ fontSize: "0.85rem", color: "rgba(0,0,0,0.48)", lineHeight: 1.8, fontWeight: 300 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ padding: "96px 0", background: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }} className="reveal">
            <div>
              <span className="section-label">What We Do</span>
              <h2 className="hf" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, color: "#0a0a0a" }}>
                Our Services
              </h2>
            </div>
            <a href="/about" className="bf" style={{ fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a96e", textDecoration: "none", borderBottom: "1px solid #c9a96e", paddingBottom: "2px" }}>
              View All Projects →
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <div key={i} className={`service-card reveal d${i + 1}`}>
                <img src={s.image} alt={s.title} />
                <div className="service-overlay">
                  <span className="service-num">{s.number}</span>
                  <div className="service-line" />
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: "80px 0", background: "linear-gradient(135deg, #0a0a0a 0%, #1a1208 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "300px", background: "radial-gradient(ellipse, rgba(201,169,110,0.08), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            {stats.map((s, i) => (
              <div key={i} className={`stat-item reveal d${i + 1}`}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{ padding: "96px 0", background: "#fafaf8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div className="reveal">
            <span className="section-label">How We Work</span>
            <h2 className="hf" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, color: "#0a0a0a", marginBottom: "0.5rem" }}>
              From First Call to Final Reveal
            </h2>
            <p className="bf" style={{ fontSize: "0.88rem", color: "rgba(0,0,0,0.4)", lineHeight: 1.9, fontWeight: 300, marginBottom: "2.5rem" }}>
              A clear, four-step process so you always know where we are — and what comes next.
            </p>
            <a href="/contact" className="cta-btn bf" style={{ background: "#c9a96e", color: "#0a0a0a" }}>
              Start Your Project
            </a>
          </div>
          <div className="reveal d2">
            {[
              { n: "01", title: "Discovery Call", desc: "We understand your lifestyle, taste, and budget before a single sketch is made." },
              { n: "02", title: "Concept & Moodboard", desc: "You see the vision — palette, materials, layout — before any commitment." },
              { n: "03", title: "Design & Execution", desc: "Our team handles procurement, vendors, and installation end to end." },
              { n: "04", title: "Handover", desc: "A walk-through of every detail. You move in; we stay available." },
            ].map((p) => (
              <div key={p.n} className="process-step">
                <span className="process-step-num">{p.n}</span>
                <div>
                  <h4 className="hf" style={{ fontSize: "1.2rem", fontWeight: 600, color: "#0a0a0a", marginBottom: "0.3rem" }}>{p.title}</h4>
                  <p className="bf" style={{ fontSize: "0.83rem", color: "rgba(0,0,0,0.45)", lineHeight: 1.8, fontWeight: 300 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "96px 0", background: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <span className="section-label">Client Stories</span>
            <h2 className="hf" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, color: "#0a0a0a" }}>
              What Our Clients Say
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {testimonials.map((t, i) => (
              <div key={i} className={`testi-card reveal d${i + 1}`}>
                <p className="bf" style={{ fontSize: "0.88rem", color: "rgba(0,0,0,0.55)", lineHeight: 1.9, fontWeight: 300, marginBottom: "1.8rem", position: "relative", zIndex: 1 }}>
                  {t.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <div className="testi-avatar">{t.initials}</div>
                  <div>
                    <p className="bf" style={{ fontSize: "0.82rem", fontWeight: 500, color: "#0a0a0a" }}>{t.name}</p>
                    <p className="bf" style={{ fontSize: "0.72rem", color: "rgba(0,0,0,0.38)", fontWeight: 300, marginTop: "2px" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: "100px 2rem", background: "linear-gradient(135deg, #0a0a0a 0%, #2e1f0a 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "400px", background: "radial-gradient(ellipse, rgba(201,169,110,0.1), transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }} className="reveal">
          <span className="section-label" style={{ display: "block", textAlign: "center", marginBottom: "1rem" }}>Let's Begin</span>
          <h2 className="hf" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 600, color: "white", marginBottom: "1.2rem", lineHeight: 1.1 }}>
            Your Space Deserves<br />
            <em style={{ color: "#c9a96e", fontStyle: "italic" }}>Intentional Design</em>
          </h2>
          <p className="bf" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.92rem", fontWeight: 300, maxWidth: "420px", margin: "0 auto 2.5rem", lineHeight: 1.8 }}>
            Tell us about your project. We'll respond within 24 hours.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" className="cta-btn bf" style={{ background: "#c9a96e", color: "#0a0a0a" }}>
              Book a Consultation
            </a>
            <a href="/about" className="cta-btn-outline cta-btn bf">
              See Our Work
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;