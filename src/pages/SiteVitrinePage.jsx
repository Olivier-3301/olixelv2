import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const SiteVitrinePage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.dataset.section]: true }));
          }
        });
      },
      { threshold: 0.12 }
    );
    Object.values(sectionRefs.current).forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  const ref = (name) => (el) => { if (el) { el.dataset.section = name; sectionRefs.current[name] = el; } };
  const vis = (name) => visibleSections[name];

  return (
    <div>
      <style>{`.fade-up{ opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1); }.fade-up.visible{ opacity: 1; transform: translateY(0); }.fade-up-d1{ transition-delay: 0.15s; }.fade-up-d2{ transition-delay: 0.3s; }.fade-up-d3{ transition-delay: 0.45s; }/* HERO SERVICE */
        .hero-service{
          padding: 80px 60px 80px; position: relative; overflow: hidden;
          background: linear-gradient(170deg, var(--cream) 0%, var(--blue-light) 50%, var(--cream) 100%);
        }.hero-service::before{
          content: ''; position: absolute; top: -150px; right: -100px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(232,131,42,0.1) 0%, transparent 70%);
          border-radius: 50%;
        }.hero-service::after{
          content: '🎨'; position: absolute; top: 160px; right: 8%;
          font-size: 120px; opacity: 0.06;
        }.hero-service-inner{
          max-width: 1200px; margin: 0 auto; position: relative; z-index: 2;
        }.hero-breadcrumb{
          display: flex; align-items: center; gap: 8px;
          font-size: 14px; color: var(--text-light); margin-bottom: 28px;
          animation: fadeIn 0.6s ease both;
        }.hero-breadcrumb a{ color: var(--orange); text-decoration: none; font-weight: 500; }.hero-breadcrumb a:hover{ text-decoration: underline; }
        }.hero-service h1{
          font-family: 'Playfair Display', serif; font-size: 52px; line-height: 1.15;
          color: var(--blue-deep); margin-bottom: 24px; font-weight: 600;
          max-width: 700px; animation: fadeUp 0.8s 0.15s ease both;
        }.hero-service h1 .highlight{
          color: var(--orange); position: relative;
        }.hero-service h1 .highlight::after{
          content: ''; position: absolute; bottom: 2px; left: 0; right: 0;
          height: 12px; background: rgba(232,131,42,0.15); z-index: -1; border-radius: 4px;
        }
        }.hero-service > div > p{
          font-size: 18px; line-height: 1.75; color: var(--text-light);
          max-width: 620px; margin-bottom: 36px; animation: fadeUp 0.8s 0.3s ease both;
        }.hero-service-badges{
          display: flex; gap: 20px; flex-wrap: wrap;
          animation: fadeUp 0.8s 0.45s ease both; margin-bottom: 40px;
        }.hero-badge-item{
          display: flex; align-items: center; gap: 10px;
          background: white; padding: 12px 20px; border-radius: 14px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.05); font-size: 14px; font-weight: 600;
          color: var(--blue-deep);
        }.hero-badge-icon{
          width: 36px; height: 36px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center; font-size: 18px;
        }.hero-badge-icon.orange{ background: var(--orange-light); }.hero-badge-icon.blue{ background: var(--blue-light); }.hero-badge-icon.green{ background: #E8F5E9; }.hero-service-actions{ display: flex; gap: 16px; animation: fadeUp 0.8s 0.6s ease both; }.btn-primary{
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--orange); color: white; padding: 16px 32px;
          border-radius: 50px; font-size: 16px; font-weight: 600;
          text-decoration: none; transition: all 0.3s; border: none;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
        }.btn-primary:hover{ background: #D4741F; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(232,131,42,0.35); }.btn-outline{
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: var(--blue); padding: 16px 32px;
          border-radius: 50px; font-size: 16px; font-weight: 600;
          text-decoration: none; transition: all 0.3s;
          border: 2px solid var(--blue-light); cursor: pointer; font-family: 'DM Sans', sans-serif;
        }.btn-outline:hover{ border-color: var(--blue); background: var(--blue-light); }/* POURQUOI */
        .why{ padding: 100px 60px; }.why-inner{ max-width: 1200px; margin: 0 auto; }.section-label{
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 13px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 2px; color: var(--orange); margin-bottom: 16px;
        }.section-label::before{ content: ''; width: 30px; height: 2px; background: var(--orange); display: block; }.section-title{
          font-family: 'Playfair Display', serif; font-size: 42px;
          color: var(--blue-deep); margin-bottom: 20px; font-weight: 600; line-height: 1.2;
        }.section-subtitle{
          font-size: 18px; color: var(--text-light); max-width: 600px; line-height: 1.7; margin-bottom: 60px;
        }.why-grid{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }.why-card{
          background: white; border-radius: 24px; padding: 36px 28px;
          text-align: center; transition: all 0.4s ease;
          border: 1px solid transparent; cursor: default;
          position: relative; overflow: hidden;
        }.why-card::before{
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: var(--orange); transform: scaleX(0); transition: transform 0.4s ease;
          transform-origin: left;
        }.why-card:hover::before{ transform: scaleX(1); }.why-card:hover{ transform: translateY(-6px); box-shadow: 0 16px 50px rgba(0,0,0,0.08); }.why-icon{
          width: 64px; height: 64px; border-radius: 18px; margin: 0 auto 20px;
          display: flex; align-items: center; justify-content: center; font-size: 28px;
        }.why-icon.w1{ background: linear-gradient(135deg, var(--orange-light), #FFE0C0); }.why-icon.w2{ background: linear-gradient(135deg, var(--blue-light), #C8DFFE); }.why-icon.w3{ background: linear-gradient(135deg, #E8F5E9, #C8E6C9); }.why-icon.w4{ background: linear-gradient(135deg, #FFF3E0, #FFE0B2); }.why-card h3{
          font-family: 'Playfair Display', serif; font-size: 20px;
          color: var(--blue-deep); margin-bottom: 10px; font-weight: 600;
        }.why-card p{ font-size: 14.5px; color: var(--text-light); line-height: 1.65; }/* SECTION OUTIL COMMERCIAL */
        .tool-section{
          padding: 100px 60px; background: var(--cream-dark); position: relative;
        }.tool-inner{
          max-width: 1200px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
        }.tool-visual{
          background: white; border-radius: 24px; padding: 40px;
          box-shadow: 0 16px 50px rgba(0,0,0,0.06); position: relative;
        }.tool-browser-bar{
          display: flex; align-items: center; gap: 8px; margin-bottom: 24px; padding-bottom: 16px;
          border-bottom: 1px solid #eee;
        }.tool-browser-dot{
          width: 12px; height: 12px; border-radius: 50%;
        }.tool-browser-dot.red{ background: #FF6B6B; }.tool-browser-dot.yellow{ background: #FFC107; }.tool-browser-dot.green{ background: #4CAF50; }.tool-browser-url{
          flex: 1; margin-left: 12px; background: #f5f5f5; border-radius: 8px;
          padding: 8px 14px; font-size: 12px; color: var(--text-light);
        }.tool-mockup{
          display: flex; flex-direction: column; gap: 16px;
        }.mockup-header{
          height: 32px; background: linear-gradient(90deg, var(--blue-deep) 60%, var(--blue) 100%);
          border-radius: 8px; position: relative; overflow: hidden;
        }.mockup-header::after{
          content: ''; position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
          width: 60px; height: 16px; background: var(--orange); border-radius: 4px;
        }.mockup-hero-block{
          height: 120px; background: linear-gradient(135deg, var(--blue-light) 0%, var(--orange-light) 100%);
          border-radius: 12px; display: flex; align-items: center; justify-content: center;
          position: relative;
        }.mockup-hero-block::before{
          content: 'Votre site ici'; font-family: 'Caveat', cursive;
          font-size: 22px; color: var(--orange); opacity: 0.7;
        }.mockup-cards{
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
        }.mockup-card{
          height: 60px; background: #f8f8f8; border-radius: 8px;
          border: 1px solid #eee;
        }.mockup-cta-block{
          height: 28px; background: var(--orange); border-radius: 8px; opacity: 0.3;
          width: 50%; margin: 0 auto;
        }.tool-float-annotation{
          position: absolute; background: var(--orange); color: white;
          padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 600;
          box-shadow: 0 4px 16px rgba(232,131,42,0.3);
        }.tool-float-annotation.a1{ top: -12px; right: 30px; }.tool-float-annotation.a2{ bottom: 60px; left: -20px; }.tool-float-annotation::after{
          content: ''; position: absolute; bottom: -6px; left: 20px;
          width: 12px; height: 12px; background: var(--orange);
          transform: rotate(45deg);
        }.tool-float-annotation.a2::after{ bottom: auto; top: -6px; right: 20px; left: auto; }.tool-text h3{
          font-family: 'Playfair Display', serif; font-size: 36px;
          color: var(--blue-deep); margin-bottom: 24px; line-height: 1.25;
        }.tool-text p{
          font-size: 16px; line-height: 1.8; color: var(--text-light); margin-bottom: 16px;
        }.tool-text p strong{ color: var(--text); }.tool-handwritten{
          font-family: 'Caveat', cursive; font-size: 24px; color: var(--orange);
          margin-top: 20px;
        }/* PROCESS SECTION */
        .process-section{
          padding: 100px 60px; background: var(--blue-deep);
          position: relative; overflow: hidden;
        }.process-section::before{
          content: ''; position: absolute; top: 0; left: 0; right: 0;
          height: 100%; background: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none'/%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='0.03' stroke-width='1'/%3E%3C/svg%3E");
          opacity: 0.5;
        }.process-inner{ max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }.process-section .section-label{ color: var(--orange-warm); }.process-section .section-label::before{ background: var(--orange-warm); }.process-section .section-title{ color: white; }.process-section .section-subtitle{ color: rgba(255,255,255,0.6); }.process-timeline{ display: flex; flex-direction: column; gap: 0; position: relative; }.process-line{
          position: absolute; left: 39px; top: 40px; bottom: 40px; width: 2px;
          background: linear-gradient(180deg, var(--orange) 0%, rgba(255,255,255,0.1) 100%);
        }.process-step{
          display: grid; grid-template-columns: 80px 1fr; gap: 32px;
          align-items: flex-start; padding: 32px 0; position: relative;
        }.step-marker{
          width: 80px; height: 80px; border-radius: 50%;
          background: rgba(255,255,255,0.06); border: 2px solid rgba(255,255,255,0.12);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Caveat', cursive; font-size: 28px; font-weight: 700;
          color: var(--orange-warm); transition: all 0.4s; position: relative; z-index: 2;
        }.process-step:hover .step-marker{
          background: var(--orange); color: white; border-color: var(--orange);
          transform: scale(1.08); box-shadow: 0 0 30px rgba(232,131,42,0.3);
        }.step-content{ padding-top: 12px; }.step-content h4{
          font-family: 'Playfair Display', serif; font-size: 24px;
          color: white; margin-bottom: 10px; font-weight: 600;
        }.step-content p{ font-size: 15px; color: rgba(255,255,255,0.6); line-height: 1.7; max-width: 500px; }.step-detail{
          display: inline-flex; align-items: center; gap: 8px; margin-top: 12px;
          font-size: 13px; color: var(--orange-warm); font-weight: 600;
          background: rgba(232,131,42,0.1); padding: 6px 14px; border-radius: 8px;
        }/* INCLUS */
        .included{ padding: 100px 60px; }.included-inner{ max-width: 1200px; margin: 0 auto; }.included-grid{
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start;
        }.included-list{ display: flex; flex-direction: column; gap: 16px; }.included-item{
          display: flex; align-items: flex-start; gap: 16px;
          background: white; border-radius: 16px; padding: 20px 24px;
          transition: all 0.3s; border: 1px solid transparent;
        }.included-item:hover{ border-color: rgba(232,131,42,0.2); box-shadow: 0 8px 28px rgba(0,0,0,0.04); transform: translateX(4px); }.included-check{
          width: 32px; height: 32px; border-radius: 10px;
          background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0; color: #2E7D32;
        }.included-item strong{ font-size: 15px; color: var(--blue-deep); display: block; margin-bottom: 2px; }.included-item span{ font-size: 13.5px; color: var(--text-light); line-height: 1.5; }/* PRICING */
        .pricing-card{
          background: linear-gradient(145deg, var(--blue-deep) 0%, var(--blue) 100%);
          border-radius: 28px; padding: 48px 40px; color: white;
          position: relative; overflow: hidden;
        }.pricing-card::before{
          content: ''; position: absolute; top: -40%; right: -20%;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(232,131,42,0.2) 0%, transparent 60%);
          border-radius: 50%;
        }.pricing-popular{
          display: inline-block; background: var(--orange); color: white;
          font-size: 12px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 1.5px; padding: 6px 16px; border-radius: 50px;
          margin-bottom: 20px; position: relative; z-index: 1;
        }.pricing-card h3{
          font-family: 'Playfair Display', serif; font-size: 24px;
          margin-bottom: 8px; position: relative; z-index: 1;
        }.pricing-card .subtitle{
          font-size: 14px; color: rgba(255,255,255,0.6); margin-bottom: 28px;
          position: relative; z-index: 1;
        }.pricing-amount{
          display: flex; align-items: baseline; gap: 4px; margin-bottom: 8px;
          position: relative; z-index: 1;
        }.pricing-from{ font-size: 15px; color: rgba(255,255,255,0.6); }.pricing-number{
          font-family: 'Playfair Display', serif; font-size: 56px; font-weight: 700;
          color: white; line-height: 1;
        }.pricing-currency{ font-size: 24px; color: rgba(255,255,255,0.8); }.pricing-note{ font-size: 13px; color: rgba(255,255,255,0.5); margin-bottom: 32px; position: relative; z-index: 1; }.pricing-btn{
          display: block; text-align: center; background: var(--orange); color: white;
          padding: 16px; border-radius: 50px; font-size: 16px; font-weight: 700;
          text-decoration: none; transition: all 0.3s; border: none;
          cursor: pointer; font-family: 'DM Sans', sans-serif;
          width: 100%; position: relative; z-index: 1;
        }.pricing-btn:hover{ background: #D4741F; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(232,131,42,0.4); }.pricing-guarantee{
          display: flex; align-items: center; justify-content: center; gap: 8px;
          margin-top: 16px; font-size: 13px; color: rgba(255,255,255,0.5);
          position: relative; z-index: 1;
        }/* FAQ */
        .faq{ padding: 100px 60px; background: var(--cream-dark); }.faq-inner{ max-width: 800px; margin: 0 auto; }.faq-list{ display: flex; flex-direction: column; gap: 12px; }.faq-item{
          background: white; border-radius: 18px; overflow: hidden;
          border: 1px solid transparent; transition: all 0.3s;
        }.faq-item.open{ border-color: rgba(232,131,42,0.2); box-shadow: 0 8px 28px rgba(0,0,0,0.04); }.faq-question{
          display: flex; align-items: center; justify-content: space-between;
          padding: 22px 28px; cursor: pointer; gap: 16px;
          font-size: 16px; font-weight: 600; color: var(--blue-deep);
          background: none; border: none; width: 100%; text-align: left;
          font-family: 'DM Sans', sans-serif; transition: color 0.3s;
        }.faq-question:hover{ color: var(--orange); }.faq-toggle{
          width: 32px; height: 32px; border-radius: 50%;
          background: var(--orange-light); display: flex;
          align-items: center; justify-content: center;
          font-size: 18px; color: var(--orange); flex-shrink: 0;
          transition: all 0.3s;
        }.faq-item.open .faq-toggle{ background: var(--orange); color: white; transform: rotate(45deg); }.faq-answer{
          max-height: 0; overflow: hidden; transition: max-height 0.4s ease, padding 0.4s ease;
          padding: 0 28px;
        }.faq-item.open .faq-answer{ max-height: 300px; padding: 0 28px 24px; }.faq-answer p{ font-size: 15px; color: var(--text-light); line-height: 1.75; }/* CTA BOTTOM */
        .cta-bottom{ padding: 80px 60px 100px; text-align: center; }.cta-bottom-inner{
          max-width: 800px; margin: 0 auto;
          background: linear-gradient(135deg, var(--blue-deep) 0%, var(--blue) 100%);
          border-radius: 32px; padding: 70px 60px;
          position: relative; overflow: hidden;
        }.cta-bottom-inner::before{
          content: ''; position: absolute; top: -50%; right: -20%;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(232,131,42,0.2) 0%, transparent 60%);
          border-radius: 50%;
        }.cta-bottom h2{
          font-family: 'Playfair Display', serif; font-size: 36px;
          color: white; margin-bottom: 16px; position: relative; z-index: 1;
        }.cta-bottom p{
          color: rgba(255,255,255,0.7); font-size: 17px; margin-bottom: 32px;
          position: relative; z-index: 1; line-height: 1.6;
        }.cta-bottom .btn-primary{ position: relative; z-index: 1; font-size: 17px; padding: 18px 40px; }.cta-bottom .handwritten{
          font-family: 'Caveat', cursive; color: var(--orange-warm);
          font-size: 22px; margin-top: 24px; position: relative; z-index: 1;
        }

        

        @media (max-width: 900px) {
          .hero-service{ padding: 60px 24px 60px; }.hero-service h1{ font-size: 34px; }.hero-service-badges{ flex-direction: column; gap: 10px; }.hero-service-actions{ flex-wrap: wrap; }.why-grid{ grid-template-columns: 1fr 1fr; }.tool-inner{ grid-template-columns: 1fr; gap: 40px; }.tool-visual{ order: -1; }.included-grid{ grid-template-columns: 1fr; gap: 40px; }.process-step{ grid-template-columns: 60px 1fr; gap: 20px; }.step-marker{ width: 60px; height: 60px; font-size: 22px; }.process-line{ left: 29px; }.nav-links{ display: none; }.why, .tool-section, .included, .faq, .process-section{ padding: 60px 24px; }.section-title{ font-size: 32px; }.footer-top{ grid-template-columns: 1fr 1fr; }.cta-bottom-inner{ padding: 40px 24px; }.cta-bottom h2{ font-size: 28px; }.pricing-card{ padding: 36px 28px; }
        }
      
`}</style>

      {/* HERO SERVICE */}
      <section className="hero-service">
        <div className="hero-service-inner">
          <div className="hero-breadcrumb">
            <a href="#">Accueil</a>
            <span>›</span>
            <a href="#">Mes services</a>
            <span>›</span>
            <span>Création de site vitrine</span>
          </div>

          <h1>
            Un site vitrine qui<br />
            <span className="highlight">convertit vraiment</span><br />
            vos visiteurs en clients.
          </h1>

          <p>
            Vous êtes artisan, commerçant ou entrepreneur ? Je crée votre site web sur-mesure,
            pensé pour <strong>présenter votre activité</strong>, rassurer vos prospects
            et <strong>générer des prises de contact</strong>.
          </p>

          <div className="hero-service-badges">
            <div className="hero-badge-item">
              <div className="hero-badge-icon orange">⚡</div>
              Devis gratuit sous 48h
            </div>
            <div className="hero-badge-item">
              <div className="hero-badge-icon blue">📅</div>
              Livraison en 2 à 4 semaines
            </div>
            <div className="hero-badge-item">
              <div className="hero-badge-icon green">🎓</div>
              Formation incluse
            </div>
          </div>

          <div className="hero-service-actions">
            <Link to="/contact" className="btn-primary">Demander un devis gratuit →</Link>
            <button className="btn-outline">Voir mon processus ↓</button>
          </div>
        </div>
      </section>

      {/* POURQUOI UN SITE VITRINE */}
      <section className="why" ref={ref("why")}>
        <div className="why-inner">
          <div className={`fade-up ${vis("why") ? "visible" : ""}`}>
            <div className="section-label">Pourquoi un site vitrine ?</div>
            <div className="section-title">Votre premier contact avec<br />vos futurs clients.</div>
            <div className="section-subtitle">
              Votre site web est souvent la première impression que l'on a de votre activité.
              Faites en sorte qu'elle soit mémorable.
            </div>
          </div>
          <div className="why-grid">
            {[
              { icon: "🏆", cls: "w1", title: "Crédibilité", desc: "Inspirez confiance dès le premier regard avec un site professionnel qui reflète la qualité de votre travail." },
              { icon: "📱", cls: "w2", title: "Visibilité 24/7", desc: "Votre vitrine ne ferme jamais. Vos clients peuvent vous découvrir à tout moment, même le dimanche soir." },
              { icon: "✏️", cls: "w3", title: "Autonomie", desc: "Gérez facilement votre contenu sans aucune compétence technique. Je vous forme à tout ça." },
              { icon: "🚀", cls: "w4", title: "Performances", desc: "Un site rapide, sécurisé et optimisé pour Google. Parce qu'un beau site que personne ne trouve, ça ne sert à rien." }
            ].map((c, i) => (
              <div key={i} className={`why-card fade-up fade-up-d${Math.min(i, 3)} ${vis("why") ? "visible" : ""}`}>
                <div className={`why-icon ${c.cls}`}>{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTIL COMMERCIAL */}
      <section className="tool-section" ref={ref("tool")}>
        <div className="tool-inner">
          <div className={`tool-visual fade-up ${vis("tool") ? "visible" : ""}`}>
            <div className="tool-float-annotation a1">Design sur-mesure ✨</div>
            <div className="tool-browser-bar">
              <div className="tool-browser-dot red"></div>
              <div className="tool-browser-dot yellow"></div>
              <div className="tool-browser-dot green"></div>
              <div className="tool-browser-url">votre-entreprise.fr</div>
            </div>
            <div className="tool-mockup">
              <div className="mockup-header"></div>
              <div className="mockup-hero-block"></div>
              <div className="mockup-cards">
                <div className="mockup-card"></div>
                <div className="mockup-card"></div>
                <div className="mockup-card"></div>
              </div>
              <div className="mockup-cta-block"></div>
            </div>
            <div className="tool-float-annotation a2">Appels à l'action 🎯</div>
          </div>

          <div className={`tool-text fade-up fade-up-d1 ${vis("tool") ? "visible" : ""}`}>
            <div className="section-label">Plus qu'une carte de visite</div>
            <h3>Un site qui travaille<br />pour vous.</h3>
            <p>
              Votre site web n'est pas qu'une simple présence en ligne. C'est un véritable
              <strong> outil commercial</strong> qui présente vos services, rassure vos prospects
              et les incite à vous contacter.
            </p>
            <p>
              Chaque élément est pensé pour <strong>guider le visiteur</strong> : des visuels
              professionnels qui captent l'attention, des textes clairs qui répondent aux questions,
              et des appels à l'action placés au bon endroit pour transformer la curiosité en prise de contact.
            </p>
            <p>
              Mon objectif ? Vous créer un site que vous serez <strong>fier de partager</strong>,
              et qui génère des résultats concrets pour votre activité.
            </p>
            <div className="tool-handwritten">— Pas juste joli, efficace.</div>
          </div>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="process-section" ref={ref("process")}>
        <div className="process-inner">
          <div className={`fade-up ${vis("process") ? "visible" : ""}`}>
            <div className="section-label">Mon processus</div>
            <div className="section-title">Transparent, simple,<br />sans mauvaise surprise.</div>
            <div className="section-subtitle">
              De la première discussion à la mise en ligne, je vous tiens informé à chaque étape.
            </div>
          </div>

          <div className="process-timeline">
            <div className="process-line"></div>
            {[
              {
                num: "01", title: "Échange & découverte",
                desc: "On discute de vos besoins, de votre activité, de vos clients. Je prends le temps de comprendre ce qui vous rend unique. Pas de questionnaire froid — une vraie conversation.",
                tag: "☕ Appel ou café offert"
              },
              {
                num: "02", title: "Maquette & proposition",
                desc: "Je vous présente une maquette visuelle de votre futur site. Vous voyez concrètement à quoi il ressemblera avant même que je commence le développement.",
                tag: "🎨 Validation avant développement"
              },
              {
                num: "03", title: "Développement & retours",
                desc: "Je code votre site et intègre tout votre contenu : textes, images, formulaires. Vous avez accès à l'avancement et vos retours sont les bienvenus à chaque étape.",
                tag: "🔄 Retours illimités"
              },
              {
                num: "04", title: "Livraison & formation",
                desc: "Votre site est mis en ligne. Je vous forme à la prise en main pour que vous soyez autonome. Et je reste disponible après, c'est promis.",
                tag: "🎓 30 jours de suivi offerts"
              }
            ].map((s, i) => (
              <div key={i} className={`process-step fade-up fade-up-d${Math.min(i, 3)} ${vis("process") ? "visible" : ""}`}>
                <div className="step-marker">{s.num}</div>
                <div className="step-content">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  <div className="step-detail">{s.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CE QUI EST INCLUS + TARIF */}
      <section className="included" id="devis" ref={ref("included")}>
        <div className="included-inner">
          <div className={`fade-up ${vis("included") ? "visible" : ""}`}>
            <div className="section-label">Ce qui est inclus</div>
            <div className="section-title">Tout ce qu'il faut pour<br />un site professionnel.</div>
            <div className="section-subtitle">
              Un accompagnement complet, de la conception à la mise en ligne.
              Pas de surprise, tout est dans le prix.
            </div>
          </div>

          <div className="included-grid">
            <div className={`included-list fade-up ${vis("included") ? "visible" : ""}`}>
              {[
                { title: "Design sur-mesure", desc: "Un design unique adapté à votre identité, pas un template générique." },
                { title: "Responsive mobile & tablette", desc: "Votre site s'adapte parfaitement à tous les écrans." },
                { title: "Optimisation SEO de base", desc: "Structure et balises optimisées pour être bien référencé sur Google." },
                { title: "Intégration Google Analytics", desc: "Suivez vos visiteurs et comprenez d'où ils viennent." },
                { title: "Formulaire de contact", desc: "Vos clients peuvent vous contacter facilement depuis votre site." },
                { title: "Formation à la prise en main", desc: "Je vous apprends à modifier vos textes et images en toute autonomie." },
                { title: "Support post-livraison", desc: "30 jours de support inclus après la mise en ligne. Je reste dispo." },
                { title: "Hébergement 1ʳᵉ année offert", desc: "Votre site est hébergé et en ligne dès la livraison, sans frais supplémentaires." }
              ].map((item, i) => (
                <div key={i} className={`included-item fade-up ${vis("included") ? "visible" : ""}`} style={{ transitionDelay: `${i * 0.06}s` }}>
                  <div className="included-check">✓</div>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={`fade-up fade-up-d2 ${vis("included") ? "visible" : ""}`}>
              <div className="pricing-card">
                <div className="pricing-popular">Le plus demandé</div>
                <h3>Site vitrine complet</h3>
                <div className="subtitle">Idéal pour artisans & commerçants</div>
                <div className="pricing-amount">
                  <span className="pricing-from">À partir de</span>
                </div>
                <div className="pricing-amount">
                  <span className="pricing-number">800</span>
                  <span className="pricing-currency">€</span>
                </div>
                <div className="pricing-note">Possibilité de paiement en plusieurs fois</div>
                <Link to="/contact" className="pricing-btn">Demander mon devis gratuit →</Link>
                <div className="pricing-guarantee">🔒 Devis sans engagement — Réponse sous 48h</div>
              </div>

              <div style={{
                marginTop: 24, padding: "20px 24px", background: "white",
                borderRadius: 16, textAlign: "center"
              }}>
                <p style={{ fontSize: 14, color: "var(--text-light)", lineHeight: 1.6, margin: 0 }}>
                  <strong style={{ color: "var(--blue-deep)" }}>Chaque projet est unique.</strong><br />
                  Le tarif final dépend de la complexité et du nombre de pages.
                  On en discute ensemble, sans pression.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq" ref={ref("faq")}>
        <div className="faq-inner">
          <div className={`fade-up ${vis("faq") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Questions fréquentes</div>
            <div className="section-title">Vous vous demandez<br />sûrement…</div>
          </div>

          <div className={`faq-list fade-up fade-up-d1 ${vis("faq") ? "visible" : ""}`}>
            {[
              {
                q: "Combien de temps faut-il pour créer mon site ?",
                a: "En moyenne, comptez 2 à 4 semaines entre notre premier échange et la mise en ligne. Ce délai peut varier selon la complexité du projet et votre réactivité pour les retours. Je ne bâcle jamais, je préfère prendre le temps de bien faire."
              },
              {
                q: "Puis-je modifier mon site moi-même après la livraison ?",
                a: "Bien sûr ! Je vous forme à la prise en main de votre site. Vous pourrez modifier textes et images facilement, sans aucune compétence technique. Et pour des modifications plus complexes, je reste disponible."
              },
              {
                q: "Que se passe-t-il après la première année ?",
                a: "L'hébergement et le nom de domaine sont à renouveler chaque année (environ 100€/an). Je peux m'en occuper pour vous ou vous accompagner dans la démarche. Pas de piège, tout est transparent."
              },
              {
                q: "Avez-vous besoin de photos et textes de ma part ?",
                a: "Idéalement oui, car vous connaissez votre métier mieux que personne. Mais pas de panique si vous n'avez rien de prêt ! Je peux vous aider à rédiger vos textes et sélectionner des visuels professionnels."
              },
              {
                q: "Est-ce que mon site sera bien référencé sur Google ?",
                a: "Chaque site que je crée inclut une optimisation SEO de base : structure technique propre, balises correctement remplies, vitesse optimisée. Pour aller plus loin, je propose aussi un service de visibilité locale dédié."
              }
            ].map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <div className="faq-toggle">+</div>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BOTTOM */}
      <section className="cta-bottom" ref={ref("cta")}>
        <div className={`cta-bottom-inner fade-up ${vis("cta") ? "visible" : ""}`}>
          <h2>Prêt à lancer votre site ?</h2>
          <p>
            Parlons de votre projet autour d'un appel ou d'un café.<br />
            C'est gratuit, sans engagement, et ça ne prend que 15 minutes.
          </p>
          <Link to="/contact" className="btn-primary">Prendre rendez-vous gratuitement →</Link>
          <div className="handwritten" style={{ fontFamily: "'Caveat', cursive" }}>
            Je réponds personnellement à chaque message.
          </div>
        </div>
      </section>

    </div>
  );
};

export default SiteVitrinePage;
