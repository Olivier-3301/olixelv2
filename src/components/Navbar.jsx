import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <>
      <style>{`
        .nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:16px 40px;display:flex;align-items:center;justify-content:space-between;transition:all .4s;background:transparent}
        .nav.scrolled{background:rgba(253,251,247,.95);backdrop-filter:blur(12px);box-shadow:0 2px 20px rgba(0,0,0,.06);padding:12px 40px}
        .nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none}
        .nav-logo img{height:40px;width:auto}
        .nav-logo-text{font-size:22px;font-weight:700;color:var(--blue-deep);letter-spacing:-.5px}
        .nav-links{display:flex;align-items:center;gap:32px;list-style:none}
        .nav-links a{text-decoration:none;color:var(--text);font-size:15px;font-weight:500;transition:color .3s;position:relative}
        .nav-links a:hover{color:var(--orange)}
        .nav-links a::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:2px;background:var(--orange);transition:width .3s}
        .nav-links a:hover::after{width:100%}
        .nav-links a.active-link{color:var(--orange)}
        .nav-links a.active-link::after{width:100%}
        .nav-cta{background:var(--orange)!important;color:white!important;padding:10px 24px;border-radius:50px;font-weight:600!important;transition:all .3s!important;border:none;cursor:pointer;font-size:15px;text-decoration:none}
        .nav-cta:hover{background:#D4741F!important;transform:translateY(-2px);box-shadow:0 6px 20px rgba(232,131,42,.35)}
        .nav-cta::after{display:none!important}
        .nav-burger{display:none;background:none;border:none;cursor:pointer;padding:8px;flex-direction:column;gap:5px}
        .nav-burger span{display:block;width:24px;height:2px;background:var(--blue-deep);transition:all .3s}
        .nav-mobile{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(253,251,247,.98);z-index:99;flex-direction:column;align-items:center;justify-content:center;gap:24px}
        .nav-mobile.open{display:flex}
        .nav-mobile a{font-size:20px;font-weight:600;color:var(--blue-deep);text-decoration:none;padding:10px 20px;transition:color .3s}
        .nav-mobile a:hover{color:var(--orange)}
        .nav-mobile-close{position:absolute;top:20px;right:24px;background:none;border:none;font-size:28px;cursor:pointer;color:var(--text)}
        @media(max-width:900px){
          .nav-links{display:none}
          .nav-burger{display:flex}
          .nav{padding:12px 16px}
          .nav.scrolled{padding:10px 16px}
          .nav-logo img{height:32px}
        }
      `}</style>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <Link to="/" className="nav-logo">
          <img src="/images/logo-olixel.png" alt="OLIXEL" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/" className={location.pathname === "/" ? "active-link" : ""}>Accueil</Link></li>
          <li><Link to="/creation-site-vitrine" className={location.pathname.includes("vitrine") ? "active-link" : ""}>Site vitrine</Link></li>
          <li><Link to="/creation-site-commercial" className={location.pathname.includes("commercial") ? "active-link" : ""}>Site commercial</Link></li>
          <li><Link to="/visibilite-locale" className={location.pathname.includes("visibilite") ? "active-link" : ""}>Visibilité locale</Link></li>
          <li><Link to="/maintenance" className={location.pathname.includes("maintenance") ? "active-link" : ""}>Maintenance</Link></li>
          <li><Link to="/qui-suis-je" className={location.pathname.includes("qui") ? "active-link" : ""}>Qui suis-je ?</Link></li>
          <li><Link to="/contact" className="nav-cta">Me contacter</Link></li>
        </ul>
        <button className="nav-burger" onClick={() => setMobileOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>
      <div className={`nav-mobile ${mobileOpen ? "open" : ""}`}>
        <button className="nav-mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        <Link to="/">Accueil</Link>
        <Link to="/creation-site-vitrine">Site vitrine</Link>
        <Link to="/creation-site-commercial">Site commercial</Link>
        <Link to="/visibilite-locale">Visibilité locale</Link>
        <Link to="/maintenance">Maintenance</Link>
        <Link to="/qui-suis-je">Qui suis-je ?</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contact" style={{ background: "var(--orange)", color: "white", borderRadius: 50, padding: "12px 28px" }}>Me contacter</Link>
      </div>
    </>
  );
}
