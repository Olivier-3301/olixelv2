import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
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
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.dataset.section]: true,
            }));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const registerRef = (name) => (el) => {
    if (el) {
      el.dataset.section = name;
      sectionRefs.current[name] = el;
    }
  };

  const isVisible = (name) => visibleSections[name];

  return (
    <div>
      <style>{`@keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }to{ opacity: 1; transform: translateY(0); }
        }
@keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }to{ opacity: 1; transform: translateY(0); }
        }

.fade-up{
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }.fade-up.visible{
          opacity: 1;
          transform: translateY(0);
        }.fade-up-delay-1{ transition-delay: 0.15s; }.fade-up-delay-2{ transition-delay: 0.3s; }.fade-up-delay-3{ transition-delay: 0.45s; }.handwritten{
          font-family: 'Caveat', cursive;
        }.elegant{
          font-family: 'Playfair Display', serif;
        }/* HERO */
        .home-hero{
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 80px 60px 80px;
          position: relative;
          overflow: hidden;
        }.home-hero::before{
          content: '';
          position: absolute;
          top: -200px;
          right: -200px;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(232, 131, 42, 0.08) 0%, transparent 70%);
          border-radius: 50%;
        }.home-hero::after{
          content: '';
          position: absolute;
          bottom: -100px;
          left: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(27, 79, 138, 0.06) 0%, transparent 70%);
          border-radius: 50%;
        }.hero-content{
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 80px;
          align-items: center;
          width: 100%;
        }.hero-text{ position: relative; z-index: 2; }.hero-badge{
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--orange-light);
          color: var(--orange);
          padding: 8px 18px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 28px;
          animation: fadeInDown 0.8s ease forwards;
        }.hero-badge .dot{
          width: 8px;
          height: 8px;
          background: var(--orange);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        }
        .home-hero h1{
          font-family: 'Playfair Display', serif;
          font-size: 52px;
          line-height: 1.15;
          color: var(--blue-deep);
          margin-bottom: 24px;
          font-weight: 600;
          animation: fadeInUp 0.8s 0.2s ease both;
        }.home-hero h1 .highlight{
          color: var(--orange);
          position: relative;
        }.home-hero h1 .highlight::after{
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          right: 0;
          height: 12px;
          background: rgba(232, 131, 42, 0.15);
          z-index: -1;
          border-radius: 4px;
        }.home-hero p{
          font-size: 18px;
          line-height: 1.7;
          color: var(--text-light);
          margin-bottom: 36px;
          max-width: 500px;
          animation: fadeInUp 0.8s 0.4s ease both;
        }
        .hero-actions{
          display: flex;
          gap: 16px;
          align-items: center;
          animation: fadeInUp 0.8s 0.6s ease both;
        }.btn-primary{
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--orange);
          color: white;
          padding: 16px 32px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
        }.btn-primary:hover{
          background: #D4741F;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(232, 131, 42, 0.35);
        }.btn-secondary{
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: var(--blue);
          padding: 16px 32px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s;
          border: 2px solid var(--blue-light);
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
        }.btn-secondary:hover{
          border-color: var(--blue);
          background: var(--blue-light);
        }/* HERO PHOTO */
        .hero-visual{
          position: relative;
          display: flex;
          justify-content: center;
          animation: fadeInUp 1s 0.5s ease both;
        }.hero-photo-container{
          position: relative;
          width: 380px;
          height: 460px;
        }.hero-photo{
          width: 100%;
          height: 100%;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, var(--blue-light) 0%, var(--cream-dark) 100%);
          box-shadow: 0 20px 60px rgba(27, 79, 138, 0.15);
        }.hero-photo-placeholder{
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: var(--blue);
        }.hero-photo-placeholder svg{
          opacity: 0.3;
        }.hero-photo-placeholder span{
          font-size: 14px;
          font-weight: 500;
          opacity: 0.5;
        }.hero-float-card{
          position: absolute;
          background: white;
          border-radius: 16px;
          padding: 16px 20px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          display: flex;
          align-items: center;
          gap: 12px;
          animation: float 3s ease-in-out infinite;
        }.hero-float-card.card-1{
          bottom: -20px;
          left: -40px;
          animation-delay: 0s;
        }.hero-float-card.card-2{
          top: 30px;
          right: -50px;
          animation-delay: 1.5s;
        }
        }.float-icon{
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }.float-icon.orange{ background: var(--orange-light); }.float-icon.blue{ background: var(--blue-light); }.float-text strong{
          font-size: 14px;
          display: block;
          color: var(--text);
        }.float-text span{
          font-size: 12px;
          color: var(--text-light);
        }.hero-handwritten{
          position: absolute;
          bottom: -50px;
          right: 20px;
          font-family: 'Caveat', cursive;
          font-size: 20px;
          color: var(--orange);
          transform: rotate(-4deg);
          animation: fadeInUp 1s 1s ease both;
        }.hero-handwritten::before{
          content: '↗';
          margin-right: 6px;
          font-size: 24px;
        }/* TRUST BAR */
        .trust-bar{
          padding: 40px 60px;
          max-width: 1200px;
          margin: 0 auto;
        }.trust-content{
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 50px;
          flex-wrap: wrap;
        }.trust-item{
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-light);
          font-size: 15px;
        }.trust-item svg{
          color: var(--orange);
          flex-shrink: 0;
        }/* SECTION APPROACH - Le + important */
        .approach{
          padding: 100px 60px;
          position: relative;
        }.approach-inner{
          max-width: 1200px;
          margin: 0 auto;
        }.section-label{
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--orange);
          margin-bottom: 16px;
        }.section-label::before{
          content: '';
          width: 30px;
          height: 2px;
          background: var(--orange);
          display: block;
        }.section-title{
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          color: var(--blue-deep);
          margin-bottom: 20px;
          font-weight: 600;
          line-height: 1.2;
        }.section-subtitle{
          font-size: 18px;
          color: var(--text-light);
          max-width: 600px;
          line-height: 1.7;
          margin-bottom: 60px;
        }.approach-grid{
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }.approach-text-block h3{
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          color: var(--blue-deep);
          margin-bottom: 20px;
          line-height: 1.3;
        }.approach-text-block p{
          font-size: 16px;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 16px;
        }.approach-signature{
          font-family: 'Caveat', cursive;
          font-size: 26px;
          color: var(--orange);
          margin-top: 24px;
        }.values-list{
          display: flex;
          flex-direction: column;
          gap: 24px;
        }.value-card{
          background: white;
          border-radius: 20px;
          padding: 28px 32px;
          display: flex;
          align-items: flex-start;
          gap: 20px;
          transition: all 0.4s ease;
          border: 1px solid transparent;
          cursor: default;
        }.value-card:hover{
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.06);
          border-color: rgba(232, 131, 42, 0.2);
        }.value-icon{
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          flex-shrink: 0;
        }.value-icon.v1{ background: var(--orange-light); }.value-icon.v2{ background: var(--blue-light); }.value-icon.v3{ background: #E8F5E9; }.value-card h4{
          font-size: 17px;
          font-weight: 700;
          color: var(--blue-deep);
          margin-bottom: 6px;
        }.value-card p{
          font-size: 14.5px;
          color: var(--text-light);
          line-height: 1.6;
        }/* SERVICES */
        .services{
          padding: 100px 60px;
          background: var(--blue-deep);
          position: relative;
          overflow: hidden;
        }.services::before{
          content: '';
          position: absolute;
          top: -80px;
          left: 0;
          right: 0;
          height: 80px;
          background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 0%);
        }.services::after{
          content: '';
          position: absolute;
          bottom: -80px;
          left: 0;
          right: 0;
          height: 80px;
          background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }.services-inner{
          max-width: 1200px;
          margin: 0 auto;
        }.services .section-label{ color: var(--orange-warm); }.services .section-label::before{ background: var(--orange-warm); }.services .section-title{ color: white; }.services .section-subtitle{ color: rgba(255,255,255,0.65); }.services-grid{
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }.service-card{
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          padding: 36px 32px;
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          cursor: default;
        }.service-card:hover{
          background: rgba(255,255,255,0.1);
          border-color: rgba(232, 131, 42, 0.4);
          transform: translateY(-6px);
        }.service-icon{
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: rgba(232, 131, 42, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin-bottom: 24px;
        }.service-card h3{
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          color: white;
          margin-bottom: 14px;
          font-weight: 600;
        }.service-card p{
          font-size: 15px;
          line-height: 1.7;
          color: rgba(255,255,255,0.6);
          margin-bottom: 20px;
        }.service-features{
          display: flex;
          flex-direction: column;
          gap: 10px;
        }.service-feature{
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: rgba(255,255,255,0.7);
        }.service-feature .check{
          color: var(--orange-warm);
          font-weight: 700;
        }/* PROCESS */
        .process{
          padding: 120px 60px 100px;
          background: var(--cream);
        }.process-inner{
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }.process .section-label{ justify-content: center; }.process-steps{
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-top: 60px;
          position: relative;
        }.process-steps::before{
          content: '';
          position: absolute;
          top: 45px;
          left: 12%;
          right: 12%;
          height: 2px;
          background: linear-gradient(90deg, var(--orange-light), var(--blue-light));
          z-index: 0;
        }.process-step{
          text-align: center;
          position: relative;
          z-index: 1;
        }.step-number{
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-family: 'Caveat', cursive;
          font-size: 28px;
          font-weight: 700;
          color: var(--orange);
          box-shadow: 0 6px 24px rgba(0,0,0,0.06);
          border: 2px solid var(--orange-light);
          transition: all 0.3s;
        }.process-step:hover .step-number{
          background: var(--orange);
          color: white;
          border-color: var(--orange);
          transform: scale(1.08);
        }.process-step h4{
          font-size: 17px;
          font-weight: 700;
          color: var(--blue-deep);
          margin-bottom: 8px;
        }.process-step p{
          font-size: 14px;
          color: var(--text-light);
          line-height: 1.6;
          max-width: 220px;
          margin: 0 auto;
        }/* TESTIMONIALS */
        .testimonials{
          padding: 100px 60px;
          background: white;
        }.testimonials-inner{
          max-width: 1200px;
          margin: 0 auto;
        }.testimonials-grid{
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
          margin-top: 60px;
        }.testimonial-card{
          background: var(--cream);
          border-radius: 24px;
          padding: 36px;
          position: relative;
          transition: all 0.3s;
        }.testimonial-card:hover{
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.06);
        }.testimonial-quote{
          font-size: 40px;
          font-family: 'Playfair Display', serif;
          color: var(--orange);
          opacity: 0.3;
          line-height: 1;
          margin-bottom: 8px;
        }.testimonial-card p{
          font-size: 15.5px;
          line-height: 1.75;
          color: var(--text);
          font-style: italic;
          margin-bottom: 20px;
        }.testimonial-author{
          display: flex;
          align-items: center;
          gap: 12px;
        }.testimonial-avatar{
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--blue-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--blue);
          font-size: 16px;
        }.testimonial-author strong{
          display: block;
          font-size: 15px;
          color: var(--blue-deep);
        }.testimonial-author span{
          font-size: 13px;
          color: var(--text-light);
        }.testimonial-stars{
          color: var(--orange-warm);
          font-size: 14px;
          margin-bottom: 14px;
          letter-spacing: 2px;
        }/* CTA */
        .cta{
          padding: 100px 60px;
          background: var(--cream);
          text-align: center;
        }.cta-inner{
          max-width: 800px;
          margin: 0 auto;
          background: linear-gradient(135deg, var(--blue-deep) 0%, var(--blue) 100%);
          border-radius: 32px;
          padding: 70px 60px;
          position: relative;
          overflow: hidden;
        }.cta-inner::before{
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(232, 131, 42, 0.2) 0%, transparent 60%);
          border-radius: 50%;
        }.cta-inner::after{
          content: '';
          position: absolute;
          bottom: -30%;
          left: -10%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 60%);
          border-radius: 50%;
        }.cta h2{
          font-family: 'Playfair Display', serif;
          font-size: 38px;
          color: white;
          margin-bottom: 16px;
          position: relative;
          z-index: 1;
        }.cta p{
          color: rgba(255,255,255,0.7);
          font-size: 17px;
          margin-bottom: 36px;
          position: relative;
          z-index: 1;
          line-height: 1.6;
        }.cta .btn-primary{
          position: relative;
          z-index: 1;
          background: var(--orange);
          font-size: 17px;
          padding: 18px 40px;
        }.cta .handwritten{
          color: var(--orange-warm);
          font-size: 22px;
          margin-top: 24px;
          position: relative;
          z-index: 1;
        }

        
        @media (max-width: 900px) {
          .hero-content{ grid-template-columns: 1fr; gap: 40px; text-align: center; }.home-hero h1{ font-size: 36px; }.home-hero p{ max-width: 100%; margin-left: auto; margin-right: auto; }.hero-actions{ justify-content: center; flex-wrap: wrap; }.hero-visual{ order: -1; display: flex; justify-content: center; }.hero-photo-container{ width: 220px; height: 270px; }.hero-float-card{ display: none; }.hero-handwritten{ display: none; }.home-hero{ padding: 60px 24px 60px; }.approach-grid{ grid-template-columns: 1fr; gap: 40px; }.services-grid{ grid-template-columns: 1fr; }.process-steps{ grid-template-columns: 1fr 1fr; }.process-steps::before{ display: none; }.testimonials-grid{ grid-template-columns: 1fr; }.nav-links{ display: none; }.footer-top{ grid-template-columns: 1fr 1fr; }.section-title{ font-size: 32px; }.approach, .services, .process, .testimonials, .cta{ padding: 60px 24px; }.cta-inner{ padding: 40px 24px; }.cta h2{ font-size: 28px; }
        }
      
}`}</style>


      {/* HERO */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="dot"></span>
              Disponible pour votre projet
            </div>
            <h1>
              Votre site web,<br />
              créé avec <span className="highlight">du cœur</span><br />
              et du bon sens.
            </h1>
            <p>
              Je suis un créateur web indépendant, basé près de Bordeaux. 
              J'accompagne les artisans et commerçants pas à pas, 
              avec <strong>un seul interlocuteur</strong> : moi.
            </p>
            <div className="hero-actions">
<Link to="/contact" className="btn-primary">Parlons de votre projet →</Link>
<Link to="/creation-site-vitrine" className="btn-secondary">Découvrir mes offres</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-container">
              <div className="hero-photo">
                <img src="/images/olivier.jpg" alt="Olivier — OLIXEL" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="hero-float-card card-1">
                <div className="float-icon orange">🤝</div>
                <div className="float-text">
                  <strong>Un seul interlocuteur</strong>
                  <span>Du début à la fin</span>
                </div>
              </div>
              <div className="hero-float-card card-2">
                <div className="float-icon blue">⭐</div>
                <div className="float-text">
                  <strong>100% satisfaction</strong>
                  <span>Avis Google 5/5</span>
                </div>
              </div>
            </div>
            <div className="hero-handwritten">C'est moi, derrière OLIXEL !</div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar" ref={registerRef("trust")} >
        <div className={`trust-content fade-up ${isVisible("trust") ? "visible" : ""}`}>
          <div className="trust-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            Pas de jargon technique
          </div>
          <div className="trust-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            Tarifs clairs et transparents
          </div>
          <div className="trust-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            Basé dans le Val de l'Eyre
          </div>
          <div className="trust-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            Accompagnement humain
          </div>
        </div>
      </div>

      {/* APPROACH */}
      <section className="approach" id="approche" ref={registerRef("approach")}>
        <div className="approach-inner">
          <div className="approach-grid">
            <div className={`approach-text-block fade-up ${isVisible("approach") ? "visible" : ""}`}>
              <div className="section-label">Pourquoi moi ?</div>
              <h3>
                Je ne suis pas une agence.<br />
                Je suis <em>votre</em> partenaire.
              </h3>
              <p>
                Quand vous travaillez avec OLIXEL, vous ne parlez pas à un commercial 
                qui transmet votre dossier à un développeur que vous ne verrez jamais. 
                Vous parlez directement à la personne qui va créer votre site.
              </p>
              <p>
                Je prends le temps de comprendre votre métier, vos clients, 
                ce qui vous rend unique. Parce qu'un bon site, ça commence par 
                une bonne écoute.
              </p>
              <div className="approach-signature">— La qualité plutôt que la quantité.</div>
            </div>
            <div className={`values-list fade-up fade-up-delay-1 ${isVisible("approach") ? "visible" : ""}`}>
              <div className="value-card">
                <div className="value-icon v1">👂</div>
                <div>
                  <h4>Écoute sincère</h4>
                  <p>Je ne vous impose rien. On construit votre projet ensemble, à votre rythme, en partant de vos vrais besoins.</p>
                </div>
              </div>
              <div className="value-card">
                <div className="value-icon v2">💬</div>
                <div>
                  <h4>Parler vrai</h4>
                  <p>Pas de mots compliqués, pas de devis qui gonflent. Je vous explique tout clairement — comme si on discutait autour d'un café.</p>
                </div>
              </div>
              <div className="value-card">
                <div className="value-icon v3">🌱</div>
                <div>
                  <h4>Relation durable</h4>
                  <p>Mon travail ne s'arrête pas à la mise en ligne. Je reste là pour vous, même après la livraison.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services" ref={registerRef("services")}>
        <div className="services-inner">
          <div className={`fade-up ${isVisible("services") ? "visible" : ""}`}>
            <div className="section-label">Ce que je fais</div>
            <div className="section-title">Des solutions simples,<br />pour des résultats concrets.</div>
            <div className="section-subtitle">
              Chaque offre est pensée pour les artisans, commerçants et petites entreprises
              qui veulent être visibles sans se compliquer la vie.
            </div>
          </div>
          <div className="services-grid">
            <div className={`service-card fade-up ${isVisible("services") ? "visible" : ""}`}>
              <div className="service-icon">🎨</div>
              <h3>Site vitrine</h3>
              <p>Un site à votre image, clair et professionnel, qui donne envie à vos clients de vous contacter.</p>
              <div className="service-features">
                <div className="service-feature"><span className="check">✓</span> Design sur-mesure</div>
                <div className="service-feature"><span className="check">✓</span> Adapté mobile & tablette</div>
                <div className="service-feature"><span className="check">✓</span> Optimisé pour Google</div>
              </div>
            </div>
            <div className={`service-card fade-up fade-up-delay-1 ${isVisible("services") ? "visible" : ""}`}>
              <div className="service-icon">📍</div>
              <h3>Visibilité locale</h3>
              <p>Soyez trouvé par ceux qui cherchent vos services près de chez eux. On vous met sur la carte.</p>
              <div className="service-features">
                <div className="service-feature"><span className="check">✓</span> Fiche Google optimisée</div>
                <div className="service-feature"><span className="check">✓</span> Référencement local</div>
                <div className="service-feature"><span className="check">✓</span> Présence annuaires</div>
              </div>
            </div>
            <div className={`service-card fade-up fade-up-delay-2 ${isVisible("services") ? "visible" : ""}`}>
              <div className="service-icon">🛡️</div>
              <h3>Maintenance</h3>
              <p>Mises à jour, sécurité, petits correctifs. Vous n'avez pas à vous en soucier, je m'occupe de tout.</p>
              <div className="service-features">
                <div className="service-feature"><span className="check">✓</span> Mises à jour régulières</div>
                <div className="service-feature"><span className="check">✓</span> Sauvegardes sécurisées</div>
                <div className="service-feature"><span className="check">✓</span> Support réactif</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process" id="methode" ref={registerRef("process")}>
        <div className="process-inner">
          <div className={`fade-up ${isVisible("process") ? "visible" : ""}`}>
            <div className="section-label">Comment ça marche</div>
            <div className="section-title">Simple comme bonjour.</div>
            <div className="section-subtitle" style={{ margin: "0 auto 0", maxWidth: 550 }}>
              Pas de processus interminable. 4 étapes, et votre site est en ligne.
            </div>
          </div>
          <div className="process-steps">
            {[
              { num: "01", title: "On discute", desc: "Un appel ou un café pour comprendre votre projet et vos attentes." },
              { num: "02", title: "Je crée", desc: "Je construis votre site et vous montre l'avancement régulièrement." },
              { num: "03", title: "On ajuste", desc: "Vos retours comptent. On peaufine ensemble jusqu'à ce que ce soit parfait." },
              { num: "04", title: "C'est en ligne !", desc: "Votre site est publié. Et moi, je reste disponible pour la suite." }
            ].map((step, i) => (
              <div
                key={i}
                className={`process-step fade-up fade-up-delay-${i > 2 ? 3 : i} ${isVisible("process") ? "visible" : ""}`}
              >
                <div className="step-number">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials" id="avis" ref={registerRef("testimonials")}>
        <div className="testimonials-inner">
          <div className={`fade-up ${isVisible("testimonials") ? "visible" : ""}`}>
            <div className="section-label">Ils m'ont fait confiance</div>
            <div className="section-title">Ce qu'en disent mes clients.</div>
            <div className="section-subtitle">
              La meilleure preuve de mon travail, ce sont les mots de ceux qui l'ont vécu.
            </div>
          </div>
          <div className="testimonials-grid">
            {[
              {
                text: "Un vrai plaisir de travailler avec OLIXEL. Il a su comprendre mon métier et créer un site qui me ressemble vraiment. Toujours disponible et à l'écoute !",
                name: "Marie D.",
                role: "Artisan fleuriste, Le Barp",
                initials: "MD"
              },
              {
                text: "Enfin quelqu'un qui explique simplement ! Mon site est beau, rapide, et mes clients me trouvent facilement sur Google. Je recommande les yeux fermés.",
                name: "Thomas L.",
                role: "Plombier, Salles",
                initials: "TL"
              },
              {
                text: "Ce qui m'a convaincue, c'est le côté humain. Pas de blabla commercial, juste quelqu'un de passionné qui prend soin de ses clients.",
                name: "Sophie M.",
                role: "Esthéticienne, Belin-Béliet",
                initials: "SM"
              },
              {
                text: "Mon ancien site était vieillissant. OLIXEL m'a proposé quelque chose de moderne et efficace, dans mon budget. Le suivi après la mise en ligne est top.",
                name: "Pierre R.",
                role: "Menuisier, Mios",
                initials: "PR"
              }
            ].map((t, i) => (
              <div
                key={i}
                className={`testimonial-card fade-up fade-up-delay-${i % 2} ${isVisible("testimonials") ? "visible" : ""}`}
              >
                <div className="testimonial-quote">"</div>
                <div className="testimonial-stars">★★★★★</div>
                <p>{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="contact" ref={registerRef("cta")}>
        <div className={`cta-inner fade-up ${isVisible("cta") ? "visible" : ""}`}>
          <h2>Envie d'un site qui vous ressemble ?</h2>
          <p>
            Prenons un moment pour discuter de votre projet. Pas d'engagement,
            pas de pression — juste une conversation pour voir comment je peux vous aider.
          </p>
<Link to="/contact" className="btn-primary">Prendre rendez-vous gratuitement →</Link>
          <div className="handwritten">Réponse sous 24h, promis !</div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
