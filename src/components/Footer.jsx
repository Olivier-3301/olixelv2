import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer{padding:60px 60px 30px;background:var(--cream-dark)}
        .footer-inner{max-width:1200px;margin:0 auto}
        .footer-top{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;padding-bottom:40px;border-bottom:1px solid rgba(0,0,0,.08)}
        .footer-brand p{font-size:14px;color:var(--text-light);line-height:1.7;margin-top:16px;max-width:280px}
        .fc h4{font-size:14px;font-weight:700;color:var(--blue-deep);margin-bottom:16px;text-transform:uppercase;letter-spacing:1px}
        .fc a{display:block;font-size:14px;color:var(--text-light);text-decoration:none;margin-bottom:10px;transition:color .3s}
        .fc a:hover{color:var(--orange)}
        .footer-bottom{padding-top:24px;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--text-light)}
        .footer-bottom a{color:var(--text-light);text-decoration:none}.footer-bottom a:hover{color:var(--orange)}
        @media(max-width:900px){.footer{padding:40px 20px}.footer-top{grid-template-columns:1fr 1fr;gap:24px}.footer-bottom{flex-direction:column;gap:8px;text-align:center}.footer-brand{grid-column:1 / -1}}
      `}</style>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <img src="/images/logo-olixel.png" alt="OLIXEL" style={{ height: 36, width: "auto" }} />
              <p>Création de sites web et visibilité locale pour artisans et commerçants. Un partenaire humain, pas une usine à sites.</p>
            </div>
            <div className="fc">
              <h4>Services</h4>
              <Link to="/creation-site-vitrine">Site vitrine</Link>
              <Link to="/creation-site-commercial">Site commercial</Link>
              <Link to="/visibilite-locale">Visibilité locale</Link>
              <Link to="/maintenance">Maintenance</Link>
            </div>
            <div className="fc">
              <h4>À propos</h4>
              <Link to="/qui-suis-je">Qui suis-je ?</Link>
              <Link to="/faq">FAQ</Link>
            </div>
            <div className="fc">
              <h4>Contact</h4>
              <a href="mailto:contact@olixel.fr">contact@olixel.fr</a>
              <span style={{ fontSize:14,color:"var(--text-light)",display:"block",marginBottom:10 }}>📍 Le Barp, Val de l'Eyre</span>
              <Link to="/contact">Prendre RDV</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 OLIXEL — Tous droits réservés</span>
            <a href="#">Mentions légales</a>
          </div>
        </div>
      </footer>
    </>
  );
}
