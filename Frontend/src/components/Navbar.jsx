import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@300;400;500&display=swap');

        .brand-font { font-family: 'Cormorant Garamond', serif; }
        .nav-font   { font-family: 'Inter', sans-serif; }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down {
          animation: slideDown 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .delay-1 { animation-delay: 0.08s; }
        .delay-2 { animation-delay: 0.14s; }
        .delay-3 { animation-delay: 0.20s; }

        /* Underline sweep effect */
        .nav-underline {
          position: relative;
          padding-bottom: 6px;
        }
        .nav-underline::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0%;
          height: 1px;
          background: #c9a96e;
          transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-underline:hover::after,
        .nav-underline.active::after { width: 100%; }

        /* Brand underline sweep */
        .brand-underline {
          position: relative;
        }
        .brand-underline::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0%;
          height: 1px;
          background: linear-gradient(90deg, #c9a96e, transparent);
          transition: width 0.4s ease;
        }
        .brand-underline:hover::after { width: 100%; }
      `}</style>

      <nav className="
        sticky top-0 z-50
        flex justify-between items-center
        px-8 h-16
        bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a]
        border-b border-white/[0.06]
        shadow-[0_2px_20px_rgba(0,0,0,0.4)]
        animate-slide-down
      ">
        {/* Brand */}
        <Link
          to="/"
          className="
            brand-font brand-underline
            text-[1.6rem] font-bold tracking-[0.15em]
            text-white no-underline
            transition-colors duration-300
            hover:text-[#c9a96e]
          "
        >
          PR INTERIOR
        </Link>

        {/* Links */}
        <div className="flex gap-10 items-center">
          {navLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className={`
                nav-font nav-underline animate-slide-down
                delay-${i + 1}
                text-[0.78rem] font-normal tracking-[0.18em] uppercase
                no-underline transition-colors duration-300
                ${location.pathname === link.to
                  ? "text-[#c9a96e] active"
                  : "text-white/65 hover:text-white"}
              `}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

export default Navbar;