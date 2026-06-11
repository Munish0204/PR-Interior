import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    id: 1,
    eyebrow: "Living Spaces",
    title: "Where Comfort Meets Craft",
    description:
      "We design living rooms that breathe — open layouts, natural textures, and lighting that shifts with your day.",
    cta: "Explore Living",
    accent: "#c9a96e",
    tag: "Residential",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
    gradient: "linear-gradient(135deg, #1a1208, #2e1f0a)",
  },
  {
    id: 2,
    eyebrow: "Bedroom Design",
    title: "Rest as a Design Intention",
    description:
      "Calm palettes, bespoke joinery, and fabrics chosen for how they feel at midnight — not just how they look in photos.",
    cta: "See Bedrooms",
    accent: "#7ec8c8",
    tag: "Sanctuary",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80",
    gradient: "linear-gradient(135deg, #0d1a1a, #0a2020)",
  },
  {
    id: 3,
    eyebrow: "Commercial Interiors",
    title: "Spaces That Work as Hard as You Do",
    description:
      "Offices and studios designed around your team's real workflow — not an open-plan cliché from a 2015 tech campus.",
    cta: "View Projects",
    accent: "#a094d4",
    tag: "Workspace",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
    gradient: "linear-gradient(135deg, #0f0f1a, #1a1a2e)",
  },
  {
    id: 4,
    eyebrow: "Kitchen & Dining",
    title: "Rooms Built Around the Table",
    description:
      "Kitchens where the stone, the steel, and the light all agree — and dining rooms that make people stay longer.",
    cta: "See Kitchens",
    accent: "#e07a5f",
    tag: "Social",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
    gradient: "linear-gradient(135deg, #1a0d08, #2e1510)",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");

  const goTo = useCallback(
    (index, dir = "next") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 420);
    },
    [animating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, "next");
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, "prev");
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500&display=swap');

        .hero-font { font-family: 'Cormorant Garamond', serif; }
        .body-font { font-family: 'Inter', sans-serif; }

        @keyframes zoomIn {
          from { transform: scale(1.07); }
          to   { transform: scale(1); }
        }
        .zoom-img {
          animation: zoomIn 7s ease forwards;
        }

        @keyframes fadeSlideNext {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeSlidePrev {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to   { opacity: 0; }
        }
        .slide-enter-next { animation: fadeSlideNext 0.42s cubic-bezier(0.22,1,0.36,1) both; }
        .slide-enter-prev { animation: fadeSlidePrev 0.42s cubic-bezier(0.22,1,0.36,1) both; }
        .slide-exit       { animation: fadeOut 0.2s ease both; }

        @keyframes grow {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .progress-fill {
          position: absolute;
          top: 0; left: 0;
          height: 100%;
          animation: grow 5.5s linear forwards;
        }

        .arrow-btn {
          width: 44px; height: 44px;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.06);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.25s, border-color 0.25s, transform 0.2s;
        }
        .arrow-btn:hover {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.5);
          transform: scale(1.08);
        }

        .dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
          border: none;
          padding: 0;
        }
        .dot.active { transform: scale(1.6); }

        .hero-cta {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 13px 34px;
          border-radius: 2px;
          cursor: pointer;
          border: none;
          transition: opacity 0.25s, transform 0.2s;
          display: inline-block;
          margin-top: 2rem;
          text-decoration: none;
          color: #0a0a0a;
        }
        .hero-cta:hover {
          opacity: 0.82;
          transform: translateY(-2px);
        }

        .tag-pill {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          padding: 4px 13px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.25);
          color: rgba(255,255,255,0.65);
          display: inline-block;
          margin-bottom: 1rem;
        }

        .progress-track {
          height: 2px;
          background: rgba(255,255,255,0.12);
          position: relative;
          overflow: hidden;
          border-radius: 2px;
          flex: 1;
        }
      `}</style>

      <section className="relative w-full h-[88vh] min-h-[540px] flex flex-col justify-end overflow-hidden">

        {/* ── Background image layer ── */}
        <div key={`bg-${current}`} className="absolute inset-0 z-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="zoom-img w-full h-full object-cover"
          />

          {/* Dark gradient — readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.40) 55%, rgba(0,0,0,0.10) 100%)",
            }}
          />

          {/* Colour tint per slide */}
          <div
            className="absolute inset-0 opacity-25"
            style={{ background: slide.gradient }}
          />
        </div>

        {/* ── Subtle grid overlay ── */}
        <div
          className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* ── Accent glow ── */}
        <div
          className="absolute top-[-10%] right-[-5%] w-[480px] h-[480px] rounded-full opacity-[0.12] blur-[110px] pointer-events-none z-[1]"
          style={{ background: slide.accent, transition: "background 0.6s ease" }}
        />

        {/* ── Slide counter ── */}
        <div className="body-font absolute top-8 right-8 z-20 text-white/30 text-xs tracking-[0.25em] select-none">
          {String(current + 1).padStart(2, "0")}&nbsp;/&nbsp;{String(slides.length).padStart(2, "0")}
        </div>

        {/* ── Vertical side label ── */}
        <div
          className="body-font absolute left-6 top-1/2 z-20 -translate-y-1/2 text-white/20 text-[0.6rem] tracking-[0.35em] uppercase select-none"
          style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
        >
          PR Interior
        </div>

        {/* ── Main slide content ── */}
        <div
          key={`content-${current}`}
          className={`relative z-10 px-10 md:px-24 pb-16 max-w-2xl ${
            animating
              ? "slide-exit"
              : direction === "next"
              ? "slide-enter-next"
              : "slide-enter-prev"
          }`}
        >
          <span className="tag-pill">{slide.tag}</span>

          <p
            className="body-font text-[0.7rem] tracking-[0.28em] uppercase mb-3 font-medium"
            style={{ color: slide.accent }}
          >
            {slide.eyebrow}
          </p>

          <h1
            className="hero-font text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-white leading-[1.04] mb-4"
            style={{ maxWidth: "600px" }}
          >
            {slide.title}
          </h1>

          <p className="body-font text-white/50 text-[0.95rem] font-light leading-relaxed max-w-[440px]">
            {slide.description}
          </p>

          <a href="#" className="hero-cta" style={{ background: slide.accent }}>
            {slide.cta}
          </a>
        </div>

        {/* ── Bottom bar: progress + dots + arrows ── */}
        <div className="relative z-10 flex items-center gap-5 px-10 md:px-24 pb-8">

          {/* Progress tracks */}
          <div className="flex gap-2 items-center" style={{ width: "160px" }}>
            {slides.map((_, i) => (
              <div key={i} className="progress-track">
                {i === current && (
                  <div
                    key={`fill-${current}`}
                    className="progress-fill"
                    style={{ background: slide.accent }}
                  />
                )}
                {i < current && (
                  <div
                    className="absolute inset-0 w-full"
                    style={{ background: slide.accent, opacity: 0.45 }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex-1" />

          {/* Dots */}
          <div className="flex gap-[10px] items-center">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? "active" : ""}`}
                style={i === current ? { background: slide.accent } : {}}
                onClick={() => goTo(i, i > current ? "next" : "prev")}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-2">
            <button className="arrow-btn" onClick={prev} aria-label="Previous slide">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8l5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="arrow-btn" onClick={next} aria-label="Next slide">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;