import React from "react";

const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@300;400;500&display=swap');

        .footer-root {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #0a0a0a 0%, #111111 100%);
          color: white;
          padding: 72px 0 0 0;
          position: relative;
          overflow: hidden;
        }

        /* Ambient glow */
        .footer-root::before {
          content: '';
          position: absolute;
          top: -80px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(201,169,110,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Entrance animation */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .footer-col {
          animation: fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both;
        }
        .footer-col:nth-child(1) { animation-delay: 0.05s; }
        .footer-col:nth-child(2) { animation-delay: 0.12s; }
        .footer-col:nth-child(3) { animation-delay: 0.19s; }
        .footer-col:nth-child(4) { animation-delay: 0.26s; }

        /* Brand */
        .footer-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: white;
          display: inline-block;
          position: relative;
          transition: color 0.3s ease;
        }
        .footer-brand::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0%;
          height: 1px;
          background: linear-gradient(90deg, #c9a96e, transparent);
          transition: width 0.4s ease;
        }
        .footer-brand:hover { color: #c9a96e; }
        .footer-brand:hover::after { width: 100%; }

        /* Section headings */
        .footer-heading {
          font-family: 'Inter', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 1.2rem;
          position: relative;
          display: inline-block;
        }
        .footer-heading::after {
          content: '';
          position: absolute;
          bottom: -6px; left: 0;
          width: 24px; height: 1px;
          background: #c9a96e;
          opacity: 0.5;
        }

        /* Nav links */
        .footer-link {
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 300;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          position: relative;
          padding-bottom: 2px;
          transition: color 0.3s ease;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0%;
          height: 1px;
          background: #c9a96e;
          transition: width 0.32s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .footer-link:hover { color: white; }
        .footer-link:hover::after { width: 100%; }

        /* Contact info */
        .footer-info {
          font-size: 0.85rem;
          font-weight: 300;
          color: rgba(255,255,255,0.45);
          line-height: 1.9;
        }

        /* Social icons */
        .social-btn {
          width: 38px; height: 38px;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          background: transparent;
          transition: background 0.25s, border-color 0.25s, transform 0.2s;
          text-decoration: none;
          color: rgba(255,255,255,0.45);
        }
        .social-btn:hover {
          background: rgba(201,169,110,0.12);
          border-color: #c9a96e;
          color: #c9a96e;
          transform: translateY(-3px);
        }

        /* Divider */
        .footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.08) 70%, transparent);
          margin: 48px 0 0 0;
        }

        /* Bottom bar */
        .footer-bottom {
          padding: 20px 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.72rem;
          font-weight: 300;
          color: rgba(255,255,255,0.22);
          letter-spacing: 0.06em;
        }

        /* Newsletter input */
        .newsletter-wrap {
          display: flex;
          margin-top: 1rem;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 2px;
          overflow: hidden;
          transition: border-color 0.3s;
        }
        .newsletter-wrap:focus-within {
          border-color: #c9a96e;
        }
        .newsletter-input {
          background: transparent;
          border: none;
          outline: none;
          color: white;
          font-family: 'Inter', sans-serif;
          font-size: 0.78rem;
          font-weight: 300;
          padding: 10px 14px;
          flex: 1;
          width: 0;
        }
        .newsletter-input::placeholder { color: rgba(255,255,255,0.25); }
        .newsletter-btn {
          background: #c9a96e;
          border: none;
          color: #0a0a0a;
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          padding: 10px 16px;
          cursor: pointer;
          transition: opacity 0.25s, transform 0.2s;
          white-space: nowrap;
        }
        .newsletter-btn:hover { opacity: 0.82; }
      `}</style>

      <footer className="footer-root">
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>

          {/* Main grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem" }}>

            {/* Brand col */}
            <div className="footer-col" style={{ gridColumn: "span 1" }}>
              <a href="/" className="footer-brand">PR INTERIOR</a>
              <p className="footer-info" style={{ marginTop: "1rem", maxWidth: "220px" }}>
                Crafting spaces that balance beauty with purpose — since 2010.
              </p>
            </div>

            {/* Services */}
            <div className="footer-col">
              <p className="footer-heading">Services</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                {["Residential Design", "Commercial Spaces", "Kitchen & Dining", "Bedroom Concepts", "2D Visualization" , "3D Visualization"].map((item) => (
                  <li key={item}>
                    <a href="#" className="footer-link">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

        

            {/* Contact + Newsletter */}
            <div className="footer-col">
              <p className="footer-heading">Get in Touch</p>
              <div className="footer-info">
                <p>Edayarpalayam</p>
                <p>Coimbatore, Tamil Nadu - 641025</p>

                <div style={{ marginTop: "0.8rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <a href="mailto:info@printerior.com" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                    <svg width="16" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16v16H4z" />
                      <path d="M22 6L12 13 2 6" />
                    </svg>
                    <span>info@printerior.com</span>
                  </a>

                  <a href="tel:+919876543210" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .78c.12.9.33 1.78.62 2.61a1 1 0 0 1-.24 1L7.87 8.13a14 14 0 0 0 6 6l1.74-1.74a1 1 0 0 1 1-.24c.83.29 1.71.5 2.61.62a1 1 0 0 1 .78 1V21z" />
                    </svg>
                    <span>+91 9345326012</span>
                  </a>

                  <a href="https://www.instagram.com/printerior" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>@printerior</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="footer-divider" />

          {/* Bottom bar */}
          <div className="footer-bottom">
            <span>© 2026 PR Interior. All rights reserved.</span>
            <span style={{ display: "flex", gap: "2rem" }}>
              <a href="IN" className="footer-link" style={{ fontSize: "0.72rem" }}>Privacy Policy</a>
              <a href="#" className="footer-link" style={{ fontSize: "0.72rem" }}>Terms of Use</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;