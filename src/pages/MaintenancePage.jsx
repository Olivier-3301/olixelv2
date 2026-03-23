import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const MaintenancePage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [activeScenario, setActiveScenario] = useState(0);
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
          if (entry.isIntersecting)
            setVisibleSections((p) => ({ ...p, [entry.target.dataset.section]: true }));
        });
      },
      { threshold: 0.12 }
    );
    Object.values(sectionRefs.current).forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  const r = (n) => (el) => { if (el) { el.dataset.section = n; sectionRefs.current[n] = el; } };
  const vi = (n) => visibleSections[n];

  const scenarios = [
    {
      icon: "🐌", title: "Mon site est lent",
      desc: "Un site lent, c'est des clients qui partent avant même de vous découvrir. Google aussi pénalise les sites lents dans ses résultats. Je diagnostique ce qui ralentit votre site et j'optimise tout : images, code, hébergement, cache.",
      result: "Résultat : un site rapide qui garde vos visiteurs et plaît à Google."
    },
    {
      icon: "⚠️", title: "Mon site affiche des erreurs",
      desc: "Page blanche, message d'erreur, formulaire qui ne fonctionne plus… Ce sont souvent des mises à jour qui ont mal tourné ou un plugin qui a planté. Je diagnostique le problème et je le corrige proprement, sans bidouillage.",
      result: "Résultat : un site qui refonctionne, avec la cause du problème identifiée et corrigée."
    },
    {
      icon: "🔓", title: "Mon site a été piraté",
      desc: "Un site WordPress non mis à jour est une cible facile. Si votre site affiche des contenus bizarres, redirige vers d'autres sites ou est signalé comme dangereux par Google — il faut agir vite. Je nettoie, je sécurise, je protège.",
      result: "Résultat : un site nettoyé, sécurisé et protégé pour que ça ne se reproduise pas."
    },
    {
      icon: "👻", title: "Mon ancien prestataire a disparu",
      desc: "C'est plus courant qu'on ne le croit. Votre développeur ne répond plus, l'agence a fermé, personne ne sait toucher au site. Je reprends le relais : je fais un état des lieux complet et je deviens votre nouveau partenaire technique.",
      result: "Résultat : vous avez à nouveau quelqu'un de fiable à qui parler."
    }
  ];

  return (
    <div>
      <style>{`
        }
        }/* HERO */
.maint-hero{padding:80px 60px 90px;position:relative;overflow:hidden;background:linear-gradient(170deg,var(--cream) 0%,var(--blue-light) 45%,var(--cream) 100%)}.maint-hero::before{content:'';position:absolute;top:-100px;right:-60px;width:500px;height:500px;background:radial-gradient(circle,rgba(27,79,138,.1) 0%,transparent 65%);border-radius:50%}.maint-hero::after{content:'🛡️';position:absolute;top:165px;right:7%;font-size:130px;opacity:.05}.hero-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1.15fr .85fr;gap:60px;align-items:center;position:relative;z-index:2}.hero-bc{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--text-light);margin-bottom:24px;animation:fadeIn .6s ease both}.hero-bc a{color:var(--orange);text-decoration:none;font-weight:500}.hero-bc a:hover{text-decoration:underline}.maint-hero h1{font-family:'Playfair Display',serif;font-size:48px;line-height:1.15;color:var(--blue-deep);margin-bottom:24px;font-weight:600;animation:fadeUp .8s .15s ease both}.maint-hero h1 .hl{color:var(--orange);position:relative}.maint-hero h1 .hl::after{content:'';position:absolute;bottom:2px;left:0;right:0;height:12px;background:rgba(232,131,42,.15);z-index:-1;border-radius:4px}.hero-txt>p{font-size:18px;line-height:1.75;color:var(--text-light);max-width:540px;margin-bottom:32px;animation:fadeUp .8s .3s ease both}.hero-badges{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:36px;animation:fadeUp .8s .45s ease both}.hb{display:flex;align-items:center;gap:8px;background:white;padding:10px 18px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.04);font-size:14px;font-weight:600;color:var(--blue-deep)}.hbi{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px}.hbi-o{background:var(--orange-light)}.hbi-b{background:var(--blue-light)}.hbi-g{background:#E8F5E9}.hero-acts{display:flex;gap:14px;animation:fadeUp .8s .6s ease both}.bp{display:inline-flex;align-items:center;gap:8px;background:var(--orange);color:white;padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif}.bp:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.35)}.bo{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--blue);padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:2px solid var(--blue-light);cursor:pointer;font-family:'DM Sans',sans-serif}.bo:hover{border-color:var(--blue);background:var(--blue-light)}/* HERO VISUAL — health check mockup */
        .hero-vis{animation:fadeUp 1s .5s ease both}.health-mock{background:white;border-radius:24px;padding:28px;box-shadow:0 20px 60px rgba(27,79,138,.12);position:relative}.hm-title{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--blue-deep);margin-bottom:20px;display:flex;align-items:center;gap:8px}.hm-title span{font-size:18px}.hm-items{display:flex;flex-direction:column;gap:10px}.hm-item{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:12px;background:var(--cream);transition:all .3s}.hm-item:hover{transform:translateX(3px)}.hm-item-left{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:var(--text)}.hm-item-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}.hm-item-dot.green{background:#4CAF50}.hm-item-dot.orange{background:var(--orange)}.hm-item-dot.red{background:#E53935}.hm-item-status{font-size:12px;font-weight:600;padding:4px 10px;border-radius:50px}.hm-item-status.ok{background:#E8F5E9;color:#2E7D32}.hm-item-status.warn{background:var(--orange-light);color:var(--orange)}.hm-item-status.bad{background:#FFEBEE;color:#C62828}.hm-score{margin-top:18px;text-align:center;padding:18px;border-radius:16px;background:linear-gradient(135deg,var(--blue-light),var(--cream))}.hm-score-label{font-size:12px;font-weight:600;color:var(--text-light);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px}.hm-score-bar{height:10px;border-radius:5px;background:#eee;position:relative;overflow:hidden;margin-bottom:8px}.hm-score-fill{position:absolute;left:0;top:0;bottom:0;width:62%;background:linear-gradient(90deg,var(--orange),var(--orange-warm));border-radius:5px;transition:width 1.5s ease}.hm-score-text{font-family:'Caveat',cursive;font-size:20px;color:var(--orange);font-weight:700}.health-float{position:absolute;background:white;border-radius:14px;padding:12px 16px;box-shadow:0 8px 28px rgba(0,0,0,.08);display:flex;align-items:center;gap:10px;animation:float 3s ease-in-out infinite}
        }.health-float.f1{top:-12px;right:-28px;animation-delay:0s}.health-float.f2{bottom:-12px;left:-28px;animation-delay:1.5s}.hfi{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px}.health-float strong{font-size:12px;display:block;color:var(--text)}.health-float span{font-size:11px;color:var(--text-light)}/* LABELS */
        .sl{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--orange);margin-bottom:16px}.sl::before{content:'';width:30px;height:2px;background:var(--orange);display:block}.st{font-family:'Playfair Display',serif;font-size:42px;color:var(--blue-deep);margin-bottom:20px;font-weight:600;line-height:1.2}.ss{font-size:18px;color:var(--text-light);max-width:620px;line-height:1.7;margin-bottom:60px}/* RISQUES */
        .risks{padding:100px 60px}.risks-inner{max-width:1200px;margin:0 auto}.risks-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.risk-card{background:white;border-radius:22px;padding:32px 26px;text-align:center;transition:all .4s;border:1px solid transparent;position:relative;overflow:hidden;cursor:default}.risk-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:4px;background:#E53935;transform:scaleX(0);transition:transform .4s;transform-origin:left}.risk-card:hover::after{transform:scaleX(1)}.risk-card:hover{transform:translateY(-6px);box-shadow:0 16px 50px rgba(0,0,0,.07)}.risk-icon{font-size:36px;margin-bottom:16px}.risk-card h3{font-size:17px;font-weight:700;color:var(--blue-deep);margin-bottom:8px}.risk-card p{font-size:14px;color:var(--text-light);line-height:1.6}/* SCENARIOS INTERACTIFS */
        .scenarios{padding:100px 60px;background:var(--cream-dark)}.scenarios-inner{max-width:1200px;margin:0 auto}.scenarios-layout{display:grid;grid-template-columns:1fr 1.3fr;gap:50px;align-items:start}.scenarios-tabs{display:flex;flex-direction:column;gap:8px}.scenario-tab{display:flex;align-items:center;gap:16px;padding:20px 24px;border-radius:16px;cursor:pointer;transition:all .3s;background:white;border:2px solid transparent;text-align:left;font-family:'DM Sans',sans-serif}.scenario-tab:hover{border-color:rgba(232,131,42,.15)}.scenario-tab.active{border-color:var(--orange);box-shadow:0 8px 28px rgba(232,131,42,.1)}.st-icon{width:48px;height:48px;border-radius:14px;background:var(--orange-light);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;transition:all .3s}.scenario-tab.active .st-icon{background:var(--orange)}.st-text h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:2px}.st-text span{font-size:13px;color:var(--text-light)}.scenario-preview{background:white;border-radius:24px;padding:40px;box-shadow:0 12px 40px rgba(0,0,0,.06);min-height:340px}.sp-header{display:flex;align-items:center;gap:14px;margin-bottom:16px}.sp-header-icon{font-size:32px}.sp-header h3{font-family:'Playfair Display',serif;font-size:26px;color:var(--blue-deep)}.sp-desc{font-size:16px;color:var(--text-light);line-height:1.8;margin-bottom:24px}.sp-result{display:flex;align-items:flex-start;gap:12px;padding:18px 22px;background:var(--cream);border-radius:16px;border-left:4px solid #4CAF50}.sp-result-icon{font-size:20px;flex-shrink:0;margin-top:2px}.sp-result p{font-size:15px;color:var(--text);line-height:1.6;font-weight:500}/* SERVICES MAINTENANCE */
        .maint-services{padding:100px 60px;background:var(--blue-deep);position:relative;overflow:hidden}.maint-services::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='.03' stroke-width='1'/%3E%3C/svg%3E");opacity:.5}.maint-inner{max-width:1200px;margin:0 auto;position:relative;z-index:1}.maint-services .sl{color:var(--orange-warm)}.maint-services .sl::before{background:var(--orange-warm)}.maint-services .st{color:white}.maint-services .ss{color:rgba(255,255,255,.6)}.maint-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.maint-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:36px 30px;transition:all .4s;cursor:default}.maint-card:hover{background:rgba(255,255,255,.1);border-color:rgba(232,131,42,.3);transform:translateY(-6px)}.mc-icon{width:56px;height:56px;border-radius:16px;background:rgba(232,131,42,.12);display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:20px}.maint-card h3{font-family:'Playfair Display',serif;font-size:20px;color:white;margin-bottom:12px;font-weight:600}.maint-card>p{font-size:14.5px;color:rgba(255,255,255,.55);line-height:1.65;margin-bottom:18px}.mc-feats{display:flex;flex-direction:column;gap:8px}.mc-feat{display:flex;align-items:center;gap:10px;font-size:13.5px;color:rgba(255,255,255,.7)}.mc-feat .ck{color:var(--orange-warm);font-weight:700}/* HONEST SECTION */
        .honest{padding:100px 60px}.honest-inner{max-width:1200px;margin:0 auto}.honest-layout{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}.honest-text h3{font-family:'Playfair Display',serif;font-size:34px;color:var(--blue-deep);margin-bottom:24px;line-height:1.3}.honest-text p{font-size:16px;line-height:1.8;color:var(--text-light);margin-bottom:16px}.honest-text p strong{color:var(--text)}.honest-hw{font-family:'Caveat',cursive;font-size:24px;color:var(--orange);margin-top:20px}.honest-points{display:flex;flex-direction:column;gap:14px}.hp{background:white;border-radius:18px;padding:22px 26px;display:flex;align-items:flex-start;gap:14px;transition:all .3s;border:1px solid transparent}.hp:hover{border-color:rgba(232,131,42,.15);transform:translateX(4px);box-shadow:0 8px 24px rgba(0,0,0,.04)}.hp-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}.hp1{background:#FFEBEE}.hp2{background:#E8F5E9}.hp3{background:var(--orange-light)}.hp4{background:var(--blue-light)}.hp h4{font-size:14px;font-weight:700;color:var(--blue-deep);margin-bottom:3px}.hp p{font-size:13.5px;color:var(--text-light);line-height:1.5;margin:0}/* PRICING */
        .pricing{padding:100px 60px;background:var(--cream-dark)}.pricing-inner{max-width:1100px;margin:0 auto}.pricing-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.pc{border-radius:28px;padding:40px 32px;position:relative;overflow:hidden;transition:all .4s}.pc.light{background:white;border:2px solid #eee}.pc.light:hover{border-color:var(--blue-light);box-shadow:0 12px 40px rgba(0,0,0,.06);transform:translateY(-4px)}.pc.dark{background:linear-gradient(145deg,var(--blue-deep),var(--blue));color:white}.pc.dark::before{content:'';position:absolute;top:-40%;right:-20%;width:280px;height:280px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.pc.dark:hover{transform:translateY(-4px);box-shadow:0 16px 50px rgba(15,52,96,.3)}.pc-badge{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:5px 14px;border-radius:50px;margin-bottom:16px;position:relative;z-index:1}.pc.light .pc-badge{background:var(--blue-light);color:var(--blue)}.pc.dark .pc-badge{background:var(--orange);color:white}.pc h3{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:6px;position:relative;z-index:1}.pc.light h3{color:var(--blue-deep)}.pc .pc-sub{font-size:13px;margin-bottom:22px;position:relative;z-index:1}.pc.light .pc-sub{color:var(--text-light)}.pc.dark .pc-sub{color:rgba(255,255,255,.6)}.pc-amount{display:flex;align-items:baseline;gap:4px;margin-bottom:4px;position:relative;z-index:1}.pc-num{font-family:'Playfair Display',serif;font-size:48px;font-weight:700;line-height:1}.pc.light .pc-num{color:var(--blue-deep)}.pc.dark .pc-num{color:white}.pc-cur{font-size:20px}.pc.light .pc-cur{color:var(--text-light)}.pc.dark .pc-cur{color:rgba(255,255,255,.7)}.pc-freq{font-size:14px;margin-left:4px}.pc.light .pc-freq{color:var(--text-light)}.pc.dark .pc-freq{color:rgba(255,255,255,.5)}.pc-type{font-size:12px;margin-bottom:24px;position:relative;z-index:1}.pc.light .pc-type{color:var(--text-light)}.pc.dark .pc-type{color:rgba(255,255,255,.45)}.pc-feats{display:flex;flex-direction:column;gap:10px;margin-bottom:24px;position:relative;z-index:1}.pc-feat{display:flex;align-items:center;gap:10px;font-size:13.5px}.pc.light .pc-feat{color:var(--text)}.pc.dark .pc-feat{color:rgba(255,255,255,.8)}.pc-feat .ck{font-weight:700}.pc.light .pc-feat .ck{color:#2E7D32}.pc.dark .pc-feat .ck{color:var(--orange-warm)}.pc-btn{display:block;text-align:center;padding:15px;border-radius:50px;font-size:15px;font-weight:700;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;width:100%;position:relative;z-index:1}.pc.light .pc-btn{background:var(--blue);color:white}.pc.light .pc-btn:hover{background:var(--blue-deep);transform:translateY(-2px);box-shadow:0 6px 20px rgba(27,79,138,.25)}.pc.dark .pc-btn{background:var(--orange);color:white}.pc.dark .pc-btn:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.4)}.pc-g{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:12px;font-size:11px;position:relative;z-index:1}.pc.light .pc-g{color:var(--text-light)}.pc.dark .pc-g{color:rgba(255,255,255,.4)}/* FAQ */
        .faq{padding:100px 60px}.faq-inner{max-width:800px;margin:0 auto}.faq-list{display:flex;flex-direction:column;gap:12px}.fi{background:white;border-radius:18px;overflow:hidden;border:1px solid transparent;transition:all .3s}.fi.open{border-color:rgba(232,131,42,.2);box-shadow:0 8px 28px rgba(0,0,0,.04)}.fq{display:flex;align-items:center;justify-content:space-between;padding:22px 28px;cursor:pointer;gap:16px;font-size:16px;font-weight:600;color:var(--blue-deep);background:none;border:none;width:100%;text-align:left;font-family:'DM Sans',sans-serif;transition:color .3s}.fq:hover{color:var(--orange)}.ft{width:32px;height:32px;border-radius:50%;background:var(--orange-light);display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--orange);flex-shrink:0;transition:all .3s}.fi.open .ft{background:var(--orange);color:white;transform:rotate(45deg)}.fa{max-height:0;overflow:hidden;transition:max-height .4s ease,padding .4s ease;padding:0 28px}.fi.open .fa{max-height:350px;padding:0 28px 24px}.fa p{font-size:15px;color:var(--text-light);line-height:1.75}/* CTA */
        .cta{padding:80px 60px 100px;text-align:center}.cta-box{max-width:800px;margin:0 auto;background:linear-gradient(135deg,var(--blue-deep),var(--blue));border-radius:32px;padding:70px 60px;position:relative;overflow:hidden}.cta-box::before{content:'';position:absolute;top:-50%;right:-20%;width:400px;height:400px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.cta-box h2{font-family:'Playfair Display',serif;font-size:36px;color:white;margin-bottom:16px;position:relative;z-index:1}.cta-box p{color:rgba(255,255,255,.7);font-size:17px;margin-bottom:32px;position:relative;z-index:1;line-height:1.6}.cta-box .bp{position:relative;z-index:1;font-size:17px;padding:18px 40px}.cta-hw{font-family:'Caveat',cursive;color:var(--orange-warm);font-size:22px;margin-top:24px;position:relative;z-index:1}

        

        @media(max-width:900px){
.maint-hero{padding:60px 24px 60px}.hero-inner{grid-template-columns:1fr;gap:40px}.maint-hero h1{font-size:34px}.hero-vis{order:-1}.risks-grid{grid-template-columns:1fr 1fr}.scenarios-layout{grid-template-columns:1fr}.maint-grid{grid-template-columns:1fr}.honest-layout{grid-template-columns:1fr}.pricing-cards{grid-template-columns:1fr}.nav-links{display:none}.risks, .scenarios, .maint-services, .honest, .pricing, .faq{padding:60px 24px}.st{font-size:32px}.cta-box{padding:40px 24px}.cta-box h2{font-size:28px}
        }
      
`}</style>

      {/* HERO */}
      <section className="maint-hero">
        <div className="hero-inner">
          <div className="hero-txt">
            <div className="hero-bc">
              <a href="#">Accueil</a><span>›</span><a href="#">Mes services</a><span>›</span><span>Maintenance</span>
            </div>
            <h1>Votre site existe déjà ?<br />Je m'en <span className="hl">occupe</span>.</h1>
            <p>
              Mises à jour en retard, site lent, problèmes de sécurité, prestataire qui ne répond plus…
              <strong> Je reprends les rênes de votre site existant</strong> pour qu'il reste performant,
              sécurisé et à jour — sans que vous ayez à y penser.
            </p>
            <div className="hero-badges">
              <div className="hb"><div className="hbi hbi-o">🔍</div>Diagnostic gratuit</div>
              <div className="hb"><div className="hbi hbi-b">🛡️</div>Sécurité renforcée</div>
              <div className="hb"><div className="hbi hbi-g">🤝</div>Un vrai humain dispo</div>
            </div>
            <div className="hero-acts">
              <Link to="/contact" className="bp">Demander un diagnostic gratuit →</Link>
              <button className="bo">Voir les formules ↓</button>
            </div>
          </div>

          <div className="hero-vis">
            <div className="health-mock">
              <div className="hm-title"><span>🩺</span> Diagnostic de votre site</div>
              <div className="hm-items">
                {[
                  { label: "Mises à jour WordPress", dot: "red", status: "En retard", cls: "bad" },
                  { label: "Certificat SSL", dot: "green", status: "OK", cls: "ok" },
                  { label: "Vitesse de chargement", dot: "orange", status: "À améliorer", cls: "warn" },
                  { label: "Sauvegarde récente", dot: "red", status: "Aucune", cls: "bad" },
                  { label: "Plugins de sécurité", dot: "orange", status: "Incomplet", cls: "warn" }
                ].map((item, i) => (
                  <div key={i} className="hm-item">
                    <div className="hm-item-left">
                      <div className={`hm-item-dot ${item.dot}`}></div>
                      {item.label}
                    </div>
                    <div className={`hm-item-status ${item.cls}`}>{item.status}</div>
                  </div>
                ))}
              </div>
              <div className="hm-score">
                <div className="hm-score-label">Score santé global</div>
                <div className="hm-score-bar"><div className="hm-score-fill"></div></div>
                <div className="hm-score-text">62/100 — Peut mieux faire !</div>
              </div>
              <div className="health-float f1">
                <div className="hfi" style={{ background: "#FFEBEE" }}>🔔</div>
                <div><strong>3 mises à jour</strong><span>en attente</span></div>
              </div>
              <div className="health-float f2">
                <div className="hfi" style={{ background: "#E8F5E9" }}>✅</div>
                <div><strong>Après OLIXEL</strong><span>Score 97/100</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RISQUES */}
      <section className="risks" ref={r("risks")}>
        <div className="risks-inner">
          <div className={`fu ${vi("risks") ? "vis" : ""}`}>
            <div className="sl">Un site non entretenu, c'est…</div>
            <div className="st">Ce qui arrive quand on laisse<br />un site sans maintenance.</div>
            <div className="ss">Ce n'est pas pour vous faire peur. C'est pour que vous sachiez exactement ce que vous risquez — et ce que vous pouvez éviter.</div>
          </div>
          <div className="risks-grid">
            {[
              { icon: "🐌", title: "Un site qui ralentit", desc: "Les plugins s'accumulent, les images ne sont pas optimisées. Vos visiteurs partent avant même de vous lire." },
              { icon: "🔓", title: "Des failles de sécurité", desc: "WordPress non mis à jour = porte ouverte aux pirates. C'est la cause n°1 de piratage de sites." },
              { icon: "💔", title: "Une image dégradée", desc: "Un site qui bugue ou qui semble abandonné envoie le mauvais message à vos futurs clients." },
              { icon: "📉", title: "Un recul sur Google", desc: "Google pénalise les sites lents, non sécurisés ou non adaptés au mobile. Votre positionnement baisse sans bruit." }
            ].map((r, i) => (
              <div key={i} className={`risk-card fu d${Math.min(i, 3)} ${vi("risks") ? "vis" : ""}`}>
                <div className="risk-icon">{r.icon}</div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCÉNARIOS INTERACTIFS */}
      <section className="scenarios" ref={r("scenarios")}>
        <div className="scenarios-inner">
          <div className={`fu ${vi("scenarios") ? "vis" : ""}`}>
            <div className="sl">Votre situation</div>
            <div className="st">Vous vous reconnaissez ?</div>
            <div className="ss">Cliquez sur la situation qui vous correspond. Je vous explique ce que je peux faire pour vous.</div>
          </div>
          <div className={`scenarios-layout fu d1 ${vi("scenarios") ? "vis" : ""}`}>
            <div className="scenarios-tabs">
              {scenarios.map((s, i) => (
                <button key={i} className={`scenario-tab ${activeScenario === i ? "active" : ""}`} onClick={() => setActiveScenario(i)}>
                  <div className="st-icon">{s.icon}</div>
                  <div className="st-text">
                    <h4>{s.title}</h4>
                    <span>Cliquez pour en savoir plus</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="scenario-preview">
              <div className="sp-header">
                <div className="sp-header-icon">{scenarios[activeScenario].icon}</div>
                <h3>{scenarios[activeScenario].title}</h3>
              </div>
              <p className="sp-desc">{scenarios[activeScenario].desc}</p>
              <div className="sp-result">
                <div className="sp-result-icon">✅</div>
                <p>{scenarios[activeScenario].result}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="maint-services" ref={r("services")}>
        <div className="maint-inner">
          <div className={`fu ${vi("services") ? "vis" : ""}`}>
            <div className="sl">Ce que je fais</div>
            <div className="st">Concrètement, je m'occupe<br />de tout ça pour vous.</div>
            <div className="ss">Vous n'avez rien à faire. Je surveille, j'interviens, je vous tiens informé.</div>
          </div>
          <div className="maint-grid">
            {[
              {
                icon: "🔄", title: "Mises à jour",
                desc: "WordPress, plugins, thème — tout est maintenu à jour pour éviter les failles et les bugs.",
                feats: ["Mises à jour WordPress & plugins", "Tests de compatibilité avant chaque MAJ", "Vérification du bon fonctionnement après"]
              },
              {
                icon: "🛡️", title: "Sécurité & sauvegardes",
                desc: "Pare-feu, surveillance, sauvegardes automatiques. Si un problème survient, je peux tout restaurer.",
                feats: ["Sauvegardes régulières (hebdomadaires)", "Protection contre les attaques", "Surveillance des tentatives d'intrusion"]
              },
              {
                icon: "⚡", title: "Performance & corrections",
                desc: "Optimisation de la vitesse, correction des bugs, petites modifications de contenu quand vous en avez besoin.",
                feats: ["Optimisation des images & du cache", "Correction de bugs et erreurs", "Petites modifications de contenu incluses"]
              }
            ].map((s, i) => (
              <div key={i} className={`maint-card fu d${i + 1} ${vi("services") ? "vis" : ""}`}>
                <div className="mc-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="mc-feats">
                  {s.feats.map((f, j) => <div key={j} className="mc-feat"><span className="ck">✓</span>{f}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HONNÊTETÉ */}
      <section className="honest" ref={r("honest")}>
        <div className="honest-inner">
          <div className="honest-layout">
            <div className={`honest-text fu ${vi("honest") ? "vis" : ""}`}>
              <div className="sl">Mon approche honnête</div>
              <h3>Je ne vais pas vous vendre<br />de la maintenance inutile.</h3>
              <p>
                Soyons clairs : <strong>tous les sites n'ont pas besoin d'un forfait mensuel</strong>.
                Si votre site est simple, bien construit et que vous n'y touchez pas souvent,
                une intervention ponctuelle peut suffire.
              </p>
              <p>
                Je ne vous pousserai jamais vers une formule dont vous n'avez pas besoin.
                On regarde ensemble votre situation, et je vous dis honnêtement ce qui est
                nécessaire — et ce qui ne l'est pas.
              </p>
              <p>
                <strong>Mon rôle, c'est de vous protéger</strong>, pas de vous facturer pour le plaisir.
              </p>
              <div className="honest-hw">— Si votre site va bien, je vous le dirai.</div>
            </div>

            <div className={`honest-points fu d1 ${vi("honest") ? "vis" : ""}`}>
              {[
                { icon: "🚫", cls: "hp1", title: "Pas de vente forcée", desc: "Si un forfait mensuel ne se justifie pas pour vous, je ne vous le proposerai pas." },
                { icon: "✅", cls: "hp2", title: "Diagnostic d'abord", desc: "Avant toute proposition, j'analyse votre site gratuitement et je vous dis où vous en êtes." },
                { icon: "💬", cls: "hp3", title: "Tout est expliqué", desc: "Chaque action que je fais, je vous l'explique. Pas de jargon, pas de mystère." },
                { icon: "🔓", cls: "hp4", title: "Sans engagement abusif", desc: "Mes forfaits sont résiliables. Si vous n'êtes pas satisfait, vous partez — sans frais cachés." }
              ].map((h, i) => (
                <div key={i} className={`hp fu ${vi("honest") ? "vis" : ""}`} style={{ transitionDelay: `${.15 + i * .08}s` }}>
                  <div className={`hp-icon ${h.cls}`}>{h.icon}</div>
                  <div>
                    <h4>{h.title}</h4>
                    <p>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing" id="tarifs" ref={r("pricing")}>
        <div className="pricing-inner">
          <div className={`fu ${vi("pricing") ? "vis" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Tarifs</div>
            <div className="st">Trois formules, zéro surprise.</div>
            <div className="ss" style={{ margin: "0 auto" }}>Choisissez ce qui correspond à votre besoin. Ou demandez-moi conseil — c'est gratuit.</div>
          </div>
          <div className={`pricing-cards fu d1 ${vi("pricing") ? "vis" : ""}`}>
            <div className="pc light">
              <div className="pc-badge">Ponctuel</div>
              <h3>Intervention unique</h3>
              <div className="pc-sub">Pour un problème précis à résoudre</div>
              <div className="pc-amount"><span className="pc-num">80</span><span className="pc-cur">€</span></div>
              <div className="pc-type">Par intervention (à partir de)</div>
              <div className="pc-feats">
                {["Diagnostic du problème", "Correction de bugs", "Mise à jour ponctuelle", "Nettoyage de site piraté", "Rapport d'intervention"].map((f, i) =>
                  <div key={i} className="pc-feat"><span className="ck">✓</span>{f}</div>
                )}
              </div>
              <Link to="/contact" className="pc-btn">Demander une intervention →</Link>
              <div className="pc-g">🔒 Devis gratuit avant toute action</div>
            </div>

            <div className="pc dark">
              <div className="pc-badge">Le plus demandé</div>
              <h3>Forfait Sérénité</h3>
              <div className="pc-sub">La tranquillité d'esprit au quotidien</div>
              <div className="pc-amount"><span className="pc-num">60</span><span className="pc-cur">€</span><span className="pc-freq">/mois</span></div>
              <div className="pc-type">Sans engagement de durée</div>
              <div className="pc-feats">
                {["Mises à jour mensuelles", "Sauvegardes hebdomadaires", "Surveillance de sécurité", "Corrections de bugs incluses", "Petites modifications de contenu", "Support prioritaire"].map((f, i) =>
                  <div key={i} className="pc-feat"><span className="ck">✓</span>{f}</div>
                )}
              </div>
              <Link to="/contact" className="pc-btn">Choisir ce forfait →</Link>
              <div className="pc-g">🔒 Résiliable à tout moment</div>
            </div>

            <div className="pc light">
              <div className="pc-badge">Complet</div>
              <h3>Forfait Évolution</h3>
              <div className="pc-sub">Maintenance + améliorations continues</div>
              <div className="pc-amount"><span className="pc-num">180</span><span className="pc-cur">€</span><span className="pc-freq">/mois</span></div>
              <div className="pc-type">Engagement 3 mois</div>
              <div className="pc-feats">
                {["Tout le Forfait Sérénité", "Modifications de contenu régulières", "Optimisation SEO continue", "Rapport mensuel détaillé", "Temps de réponse < 24h", "Conseil stratégique inclus"].map((f, i) =>
                  <div key={i} className="pc-feat"><span className="ck">✓</span>{f}</div>
                )}
              </div>
              <Link to="/contact" className="pc-btn">Demander un devis →</Link>
              <div className="pc-g">🔒 Résiliable après 3 mois</div>
            </div>
          </div>
          <div className={`fu d2 ${vi("pricing") ? "vis" : ""}`} style={{ textAlign: "center", marginTop: 28 }}>
            <p style={{ fontSize: 15, color: "var(--text-light)", lineHeight: 1.7 }}>
              <strong style={{ color: "var(--blue-deep)" }}>Vous ne savez pas quelle formule choisir ?</strong> Envoyez-moi l'adresse de votre site.
              <br />Je fais un diagnostic gratuit et je vous dis honnêtement ce dont vous avez besoin — ni plus, ni moins.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq" ref={r("faq")}>
        <div className="faq-inner">
          <div className={`fu ${vi("faq") ? "vis" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Questions fréquentes</div>
            <div className="st">Vos questions sur<br />la maintenance.</div>
          </div>
          <div className={`faq-list fu d1 ${vi("faq") ? "vis" : ""}`}>
            {[
              {
                q: "Mon site n'a pas été fait par vous, c'est un problème ?",
                a: "Pas du tout ! La majorité de mes clients en maintenance ont un site créé par quelqu'un d'autre. Que ce soit WordPress, Wix, ou un autre outil — je fais un diagnostic complet avant de commencer et je vous dis exactement ce que je peux faire. Si je ne suis pas la bonne personne pour votre cas, je vous le dis honnêtement."
              },
              {
                q: "Que se passe-t-il si mon site plante en pleine nuit ?",
                a: "Avec le forfait Sérénité ou Évolution, la surveillance est continue. Si votre site tombe, je suis alerté automatiquement et j'interviens dans les meilleurs délais. En dehors d'un forfait, vous pouvez me contacter pour une intervention d'urgence — je fais toujours de mon mieux pour être réactif."
              },
              {
                q: "Est-ce que j'ai vraiment besoin de maintenance ?",
                a: "Ça dépend. Un site WordPress oui, car les mises à jour sont fréquentes et les failles de sécurité réelles. Un site très simple sur une plateforme tout-en-un, peut-être pas. C'est exactement pour ça que le diagnostic est gratuit : je vous dis la vérité sur votre situation, et vous décidez."
              },
              {
                q: "Que comprend \"petites modifications de contenu\" ?",
                a: "Changer un texte, ajouter une photo, modifier vos horaires, mettre à jour un tarif… Tout ce qui prend moins de 30 minutes par intervention. Pour des changements plus importants (nouvelle page, refonte d'une section), on en discute et je vous fais un devis à part."
              },
              {
                q: "Je peux résilier quand je veux ?",
                a: "Le Forfait Sérénité est sans engagement : vous pouvez arrêter à la fin de n'importe quel mois. Le Forfait Évolution a un engagement de 3 mois (le temps que le travail porte ses fruits), puis c'est résiliable quand vous voulez. Pas de frais cachés, pas de mauvaise surprise."
              },
              {
                q: "Et si mon site a besoin d'une refonte complète ?",
                a: "Si lors du diagnostic je me rends compte que la maintenance ne suffira pas — que votre site a besoin d'une refonte — je vous le dis clairement. On peut alors discuter d'un nouveau projet de création. Mais je ne vous vendrai jamais de la maintenance sur un site qui n'en vaut plus la peine."
              }
            ].map((faq, i) => (
              <div key={i} className={`fi ${openFaq === i ? "open" : ""}`}>
                <button className="fq" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}<div className="ft">+</div>
                </button>
                <div className="fa"><p>{faq.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" ref={r("cta")}>
        <div className={`cta-box fu ${vi("cta") ? "vis" : ""}`}>
          <h2>Envoyez-moi l'adresse de votre site.</h2>
          <p>Je fais un diagnostic gratuit et je vous dis exactement ce qui va,<br />ce qui ne va pas, et ce qu'il faudrait faire. Sans engagement, sans jargon.</p>
          <Link to="/contact" className="bp">Demander mon diagnostic gratuit →</Link>
          <div className="cta-hw">Votre site mérite quelqu'un qui s'en occupe vraiment.</div>
        </div>
      </section>

    </div>
  );
};

export default MaintenancePage;
