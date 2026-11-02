import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const contactInfo = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Visit Us",
    value: "Edayarpalayam,  Coimbatore",
    sub: "Tamil Nadu, India — 641025",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: "Call Us",
    value: "+91 9345326012",
    sub: "Mon – Sat, 9 AM – 7 PM",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email Us",
    value: "info@printerior.com",
    sub: "We reply within 24 hours",
  },
];

function Contact() {
  const formRef = useRef();
  const [form, setForm]     = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [focused, setFocused] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.service || !form.message) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      console.log("Form data being sent:", form);
      
      // Send with explicit template variables for better reliability
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          user_name: form.name,
          user_email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      console.log("EmailJS response:", result);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500&display=swap');
        .hf { font-family: 'Cormorant Garamond', serif; }
        .bf { font-family: 'Inter', sans-serif; }

        /* Fade up */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .reveal    { animation: fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.13s; }
        .d3 { animation-delay: 0.21s; }
        .d4 { animation-delay: 0.29s; }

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

        /* ── Hero banner ── */
        .contact-hero {
          background: linear-gradient(135deg, #0a0a0a 0%, #2e1f0a 100%);
          padding: 100px 2rem 80px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .contact-hero::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%);
          width: 700px; height: 400px;
          background: radial-gradient(ellipse, rgba(201,169,110,0.1), transparent 65%);
          pointer-events: none;
        }

        /* ── Info cards ── */
        .info-card {
          background: white;
          border: 1px solid rgba(0,0,0,0.07);
          border-radius: 4px;
          padding: 2rem 1.8rem;
          display: flex;
          gap: 1.2rem;
          align-items: flex-start;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: default;
        }
        .info-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0%; height: 2px;
          background: #c9a96e;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }
        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.08);
          border-color: rgba(201,169,110,0.2);
        }
        .info-card:hover::after { width: 100%; }
        .info-icon {
          color: #c9a96e;
          flex-shrink: 0;
          margin-top: 2px;
          transition: transform 0.3s ease;
        }
        .info-card:hover .info-icon { transform: scale(1.15); }

        /* ── Form inputs ── */
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(0,0,0,0.4);
          transition: color 0.3s;
        }
        .form-label.active { color: #c9a96e; }

        .form-input {
          font-family: 'Inter', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          color: #0a0a0a;
          background: white;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 2px;
          padding: 13px 16px;
          outline: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          width: 100%;
          box-sizing: border-box;
        }
        .form-input::placeholder { color: rgba(0,0,0,0.22); }
        .form-input:focus {
          border-color: #c9a96e;
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }
        .form-input:hover:not(:focus) { border-color: rgba(0,0,0,0.22); }

        select.form-input { cursor: pointer; }

        textarea.form-input {
          resize: vertical;
          min-height: 130px;
          line-height: 1.7;
        }

        /* ── Submit button ── */
        .submit-btn {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 15px 40px;
          border-radius: 2px;
          border: none;
          cursor: pointer;
          background: #c9a96e;
          color: #0a0a0a;
          transition: opacity 0.25s, transform 0.2s;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .submit-btn:hover:not(:disabled) {
          opacity: 0.85;
          transform: translateY(-2px);
        }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        /* Spinner */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(0,0,0,0.2);
          border-top-color: #0a0a0a;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        /* Success/error banners */
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .status-banner {
          border-radius: 2px;
          padding: 14px 18px;
          font-family: 'Inter', sans-serif;
          font-size: 0.82rem;
          font-weight: 400;
          animation: slideIn 0.35s ease both;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .status-success {
          background: rgba(201,169,110,0.1);
          border: 1px solid rgba(201,169,110,0.3);
          color: #7a5c1e;
        }
        .status-error {
          background: rgba(224,122,95,0.1);
          border: 1px solid rgba(224,122,95,0.3);
          color: #a03a20;
        }

        /* ── Map placeholder ── */
        .map-wrap {
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.07);
          position: relative;
        }
        .map-wrap iframe {
          display: block;
          filter: grayscale(1) contrast(1.05);
          transition: filter 0.4s ease;
        }
        .map-wrap:hover iframe { filter: grayscale(0.3) contrast(1); }
      `}</style>

      <Navbar />

      {/* ── HERO BANNER ── */}
      <div className="contact-hero reveal">
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="section-label" style={{ textAlign: "center" }}>Get in Touch</span>
          <h1 className="hf" style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", fontWeight: 600, color: "white", lineHeight: 1.05, marginBottom: "1.2rem" }}>
            Let's Build Something<br />
            <em style={{ color: "#c9a96e", fontStyle: "italic" }}>Beautiful Together</em>
          </h1>
          <p className="bf" style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.92rem", fontWeight: 300, maxWidth: "400px", margin: "0 auto", lineHeight: 1.9 }}>
            Tell us about your project. We'll respond within 24 hours.
          </p>
        </div>
      </div>

      {/* ── INFO CARDS ── */}
      <section style={{ padding: "72px 0 0", background: "#fafaf8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {contactInfo.map((c, i) => (
              <div key={i} className={`info-card reveal d${i + 1}`}>
                <div className="info-icon">{c.icon}</div>
                <div>
                  <p className="bf" style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c9a96e", fontWeight: 500, marginBottom: "0.4rem" }}>{c.label}</p>
                  <p className="bf" style={{ fontSize: "0.9rem", fontWeight: 400, color: "#0a0a0a", marginBottom: "0.2rem" }}>{c.value}</p>
                  <p className="bf" style={{ fontSize: "0.78rem", fontWeight: 300, color: "rgba(0,0,0,0.4)" }}>{c.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN FORM + MAP ── */}
      <section style={{ padding: "72px 0 96px", background: "#fafaf8" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>

          {/* Form card */}
          <div className="reveal d1" style={{ background: "white", borderRadius: "4px", border: "1px solid rgba(0,0,0,0.07)", padding: "2.8rem 2.5rem", boxShadow: "0 8px 40px rgba(0,0,0,0.05)" }}>
            <span className="section-label">Send a Message</span>
            <h2 className="hf" style={{ fontSize: "2rem", fontWeight: 600, color: "#0a0a0a", marginBottom: "2rem" }}>
              We'd Love to Hear From You
            </h2>

            {/* Status banners */}
            {status === "success" && (
              <div className="status-banner status-success" style={{ marginBottom: "1.5rem" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Message sent! We'll get back to you within 24 hours.
              </div>
            )}
            {status === "error" && (
              <div className="status-banner status-error" style={{ marginBottom: "1.5rem" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Email sending is not configured yet. Add the EmailJS environment values, or email us directly.
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.3rem" }}>
              {/* Name + Email row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label className={`form-label ${focused === "name" ? "active" : ""}`}>Full Name *</label>
                  <input
                    name="name" type="text"
                    className="form-input"
                    placeholder="Enter Your Name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused("")}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className={`form-label ${focused === "email" ? "active" : ""}`}>Email *</label>
                  <input
                    name="email" type="email"
                    className="form-input"
                    placeholder="Enter Your Email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused("")}
                    required
                  />
                </div>
              </div>

              {/* Phone + Service row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label className={`form-label ${focused === "phone" ? "active" : ""}`}>Phone *</label>
                  <input
                    name="phone" type="tel"
                    className="form-input"
                    placeholder="Enter Your Number"
                    value={form.phone}
                    onChange={handleChange}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused("")}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className={`form-label ${focused === "service" ? "active" : ""}`}>Service *</label>
                  <select
                    name="service"
                    className="form-input"
                    value={form.service}
                    onChange={handleChange}
                    onFocus={() => setFocused("service")}
                    onBlur={() => setFocused("")}
                    required
                  >
                    <option value="">Select a service</option>
                    <option>Residential Design</option>
                    <option>Commercial Interiors</option>
                    <option>Kitchen & Dining</option>
                    <option>Bedroom Concepts</option>
                    <option>Space Planning</option>
                    <option>3D Visualization</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="form-group">
                <label className={`form-label ${focused === "message" ? "active" : ""}`}>Message *</label>
                <textarea
                  name="message"
                  className="form-input"
                  placeholder="Tell us about your project — space size, style preferences, timeline..."
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused("")}
                  required
                />
              </div>

              {/* Submit */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <><div className="spinner" /> Sending…</>
                  ) : (
                    <>
                      Send Message
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
                <p className="bf" style={{ fontSize: "0.72rem", color: "rgba(0,0,0,0.3)", fontWeight: 300 }}>
                  * Required fields
                </p>
              </div>
            </form>
          </div>

          {/* Right column — map + hours */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }} className="reveal d2">

            {/* Google Map embed */}
            <div>
              <span className="section-label">Our Location</span>
              <div className="map-wrap">
                <iframe
                  title="PR Interior Location"
                  src="https://www.google.com/maps?q=11.034522,76.920694&hl=es;z=14&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </div>

            {/* Studio hours */}
            <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "4px", padding: "2rem" }}>
              <span className="section-label">Studio Hours</span>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {[
                  { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
                  { day: "Saturday",        time: "10:00 AM – 5:00 PM" },
                  { day: "Sunday",          time: "By Appointment Only" },
                ].map((h, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.9rem 0", borderBottom: i < 2 ? "1px solid rgba(0,0,0,0.05)" : "none" }}>
                    <span className="bf" style={{ fontSize: "0.83rem", fontWeight: 400, color: "#0a0a0a" }}>{h.day}</span>
                    <span className="bf" style={{ fontSize: "0.83rem", fontWeight: 300, color: "rgba(0,0,0,0.45)" }}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div style={{ background: "linear-gradient(135deg, #0a0a0a, #2e1f0a)", borderRadius: "4px", padding: "2rem", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(201,169,110,0.12), transparent 70%)", pointerEvents: "none" }} />
              <span className="section-label">Quick Connect</span>
              <p className="hf" style={{ fontSize: "1.3rem", fontWeight: 600, color: "white", marginBottom: "1.2rem", lineHeight: 1.3 }}>
                Prefer a direct conversation?
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                <a href="tel:+919876543210" className="bf" style={{ fontSize: "0.78rem", letterSpacing: "0.1em", color: "rgba(255,255,255,0.6)", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px", transition: "color 0.25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#c9a96e"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  +91 9345326012
                </a>
                <a href="mailto:info@printerior.com" className="bf" style={{ fontSize: "0.78rem", letterSpacing: "0.1em", color: "rgba(255,255,255,0.6)", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px", transition: "color 0.25s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#c9a96e"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  info@printerior.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;