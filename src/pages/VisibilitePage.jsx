import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const VisibilitePage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [activMyth, setActivMyth] = useState(0);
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
  const v = (n) => visibleSections[n];

  return (
    <div>
      <style>{`/* HERO */
.visi-hero{padding:80px 60px 90px;position:relative;overflow:hidden;background:linear-gradient(170deg,var(--cream) 0%,#E8F0FE 45%,var(--cream) 100%)}.visi-hero::before{content:'';position:absolute;top:-100px;right:-80px;width:500px;height:500px;background:radial-gradient(circle,rgba(27,79,138,.1) 0%,transparent 65%);border-radius:50%}.visi-hero::after{content:'📍';position:absolute;top:160px;right:7%;font-size:130px;opacity:.05}.hero-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1.15fr .85fr;gap:60px;align-items:center;position:relative;z-index:2}.hero-bc{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--text-light);margin-bottom:24px;animation:fadeIn .6s ease both}.hero-bc a{color:var(--orange);text-decoration:none;font-weight:500}.hero-bc a:hover{text-decoration:underline}
        }
        }.visi-hero h1{font-family:'Playfair Display',serif;font-size:48px;line-height:1.15;color:var(--blue-deep);margin-bottom:24px;font-weight:600;animation:fadeUp .8s .15s ease both}.visi-hero h1 .hl{color:var(--orange);position:relative}.visi-hero h1 .hl::after{content:'';position:absolute;bottom:2px;left:0;right:0;height:12px;background:rgba(232,131,42,.15);z-index:-1;border-radius:4px}.hero-txt>p{font-size:18px;line-height:1.75;color:var(--text-light);max-width:540px;margin-bottom:32px;animation:fadeUp .8s .3s ease both}.hero-badges{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:36px;animation:fadeUp .8s .45s ease both}.hb{display:flex;align-items:center;gap:8px;background:white;padding:10px 18px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.04);font-size:14px;font-weight:600;color:var(--blue-deep)}.hbi{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px}.hbi-o{background:var(--orange-light)}.hbi-b{background:var(--blue-light)}.hbi-g{background:#E8F5E9}.hero-acts{display:flex;gap:14px;animation:fadeUp .8s .6s ease both}.bp{display:inline-flex;align-items:center;gap:8px;background:var(--orange);color:white;padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif}.bp:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.35)}.bo{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--blue);padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:2px solid var(--blue-light);cursor:pointer;font-family:'DM Sans',sans-serif}.bo:hover{border-color:var(--blue);background:var(--blue-light)}/* HERO VISUAL — Google Maps mockup */
        .hero-vis{animation:fadeUp 1s .5s ease both}.map-mock{background:white;border-radius:24px;padding:24px;box-shadow:0 20px 60px rgba(27,79,138,.12);position:relative}.map-search{display:flex;align-items:center;gap:10px;background:#f5f5f5;border-radius:12px;padding:12px 16px;margin-bottom:16px}.map-search-icon{font-size:18px;opacity:.4}.map-search-text{font-size:14px;color:var(--text-light);flex:1}.map-area{background:linear-gradient(135deg,#E8F0FE 0%,#d4e4fb 100%);border-radius:16px;height:140px;position:relative;overflow:hidden;margin-bottom:14px;display:flex;align-items:center;justify-content:center}.map-area::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50h100M50 0v100' stroke='%231B4F8A' stroke-opacity='.06' stroke-width='1'/%3E%3C/svg%3E")}.map-pin{font-size:36px;position:relative;z-index:1;animation:bounce 2s ease-in-out infinite}
        }.map-results{display:flex;flex-direction:column;gap:8px}.map-result{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;transition:all .3s;cursor:default}.map-result:first-child{background:var(--orange-light);border:1px solid rgba(232,131,42,.2)}.map-result:not(:first-child){background:#f9f9f9}.mr-rank{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0}.mr-1{background:var(--orange);color:white}.mr-2{background:#e0e0e0;color:var(--text-light)}.mr-3{background:#e0e0e0;color:var(--text-light)}.mr-info{flex:1}.mr-name{font-size:13px;font-weight:700;color:var(--blue-deep)}.mr-result:first-child .mr-name{color:var(--orange)}.mr-detail{font-size:11px;color:var(--text-light)}.mr-stars{font-size:11px;color:var(--orange-warm)}.map-float{position:absolute;background:white;border-radius:14px;padding:12px 16px;box-shadow:0 8px 28px rgba(0,0,0,.08);display:flex;align-items:center;gap:10px;animation:float 3s ease-in-out infinite}
        }.map-float.f1{top:-12px;right:-24px;animation-delay:0s}.map-float.f2{bottom:-12px;left:-24px;animation-delay:1.5s}.mfi{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px}.map-float strong{font-size:12px;display:block;color:var(--text)}.map-float span{font-size:11px;color:var(--text-light)}/* LABELS & TITLES */
        .sl{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--orange);margin-bottom:16px}.sl::before{content:'';width:30px;height:2px;background:var(--orange);display:block}.st{font-family:'Playfair Display',serif;font-size:42px;color:var(--blue-deep);margin-bottom:20px;font-weight:600;line-height:1.2}.ss{font-size:18px;color:var(--text-light);max-width:620px;line-height:1.7;margin-bottom:60px}/* HONESTY SECTION */
        .honesty{padding:100px 60px;position:relative}.honesty-inner{max-width:1200px;margin:0 auto}.honesty-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start}.honesty-text h3{font-family:'Playfair Display',serif;font-size:32px;color:var(--blue-deep);margin-bottom:20px;line-height:1.3}.honesty-text p{font-size:16px;line-height:1.8;color:var(--text-light);margin-bottom:16px}.honesty-text p strong{color:var(--text)}.honesty-sig{font-family:'Caveat',cursive;font-size:24px;color:var(--orange);margin-top:24px}/* HONESTY CARDS */
        .honesty-cards{display:flex;flex-direction:column;gap:16px}.hcard{background:white;border-radius:20px;padding:24px 28px;border-left:4px solid transparent;transition:all .4s;cursor:default}.hcard:hover{transform:translateX(4px);box-shadow:0 8px 28px rgba(0,0,0,.05)}.hcard.truth{border-left-color:#2E7D32}.hcard.myth{border-left-color:#D32F2F}.hcard-label{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:4px 10px;border-radius:50px;margin-bottom:10px}.hcard.truth .hcard-label{background:#E8F5E9;color:#2E7D32}.hcard.myth .hcard-label{background:#FFEBEE;color:#D32F2F}.hcard h4{font-size:16px;font-weight:700;color:var(--blue-deep);margin-bottom:6px}.hcard p{font-size:14px;color:var(--text-light);line-height:1.6}/* STATS */
        .stats{padding:80px 60px;background:var(--blue-deep);position:relative;overflow:hidden}.stats::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='.03' stroke-width='1'/%3E%3C/svg%3E");opacity:.5}.stats-inner{max-width:1200px;margin:0 auto;position:relative;z-index:1}.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px}.stat-item{text-align:center}.stat-num{font-family:'Playfair Display',serif;font-size:56px;font-weight:700;color:var(--orange-warm);line-height:1;margin-bottom:8px}.stat-label{font-size:15px;color:rgba(255,255,255,.7);line-height:1.5}.stat-source{font-size:12px;color:rgba(255,255,255,.35);margin-top:6px;font-style:italic}/* SERVICES */
        .services{padding:100px 60px;background:var(--cream-dark)}.services-inner{max-width:1200px;margin:0 auto}.services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.svc-card{background:white;border-radius:24px;padding:36px 30px;transition:all .4s;border:1px solid transparent;position:relative;overflow:hidden;cursor:default}.svc-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--orange);transform:scaleX(0);transition:transform .4s;transform-origin:left}.svc-card:hover::before{transform:scaleX(1)}.svc-card:hover{transform:translateY(-6px);box-shadow:0 16px 50px rgba(0,0,0,.07)}.svc-icon{width:60px;height:60px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:20px}.si1{background:linear-gradient(135deg,var(--orange-light),#FFE0C0)}.si2{background:linear-gradient(135deg,var(--blue-light),#C8DFFE)}.si3{background:linear-gradient(135deg,#E8F5E9,#C8E6C9)}.svc-card h3{font-family:'Playfair Display',serif;font-size:20px;color:var(--blue-deep);margin-bottom:12px;font-weight:600}.svc-card>p{font-size:14.5px;color:var(--text-light);line-height:1.65;margin-bottom:20px}.svc-list{display:flex;flex-direction:column;gap:8px}.svc-feat{display:flex;align-items:center;gap:10px;font-size:13.5px;color:var(--text)}.svc-feat .ck{color:#2E7D32;font-weight:700}.svc-honest{margin-top:18px;padding-top:16px;border-top:1px dashed #eee;font-size:13px;color:var(--text-light);font-style:italic;line-height:1.5}.svc-honest::before{content:'💬 ';font-style:normal}/* PROCESS */
        .process{padding:100px 60px}.process-inner{max-width:1200px;margin:0 auto}.process-timeline{display:flex;flex-direction:column;gap:0;position:relative;max-width:700px}.process-line{position:absolute;left:39px;top:40px;bottom:40px;width:2px;background:linear-gradient(180deg,var(--orange) 0%,var(--blue-light) 100%)}.pstep{display:grid;grid-template-columns:80px 1fr;gap:28px;align-items:flex-start;padding:28px 0;position:relative}.pstep-marker{width:80px;height:80px;border-radius:50%;background:white;border:2px solid #eee;display:flex;align-items:center;justify-content:center;font-family:'Caveat',cursive;font-size:28px;font-weight:700;color:var(--orange);transition:all .4s;position:relative;z-index:2;box-shadow:0 4px 16px rgba(0,0,0,.04)}.pstep:hover .pstep-marker{background:var(--orange);color:white;border-color:var(--orange);transform:scale(1.08);box-shadow:0 0 30px rgba(232,131,42,.2)}.pstep-content{padding-top:14px}.pstep-content h4{font-family:'Playfair Display',serif;font-size:22px;color:var(--blue-deep);margin-bottom:8px;font-weight:600}.pstep-content p{font-size:15px;color:var(--text-light);line-height:1.7;max-width:480px}.pstep-tag{display:inline-flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;font-weight:600;padding:6px 14px;border-radius:8px}.pstep-tag.honest{background:#FFF3E8;color:var(--orange)}/* WHAT TO EXPECT — réalisme */
        .expect{padding:100px 60px;background:var(--blue-deep);position:relative;overflow:hidden}.expect::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='.03' stroke-width='1'/%3E%3C/svg%3E");opacity:.5}.expect-inner{max-width:1200px;margin:0 auto;position:relative;z-index:1}.expect .sl{color:var(--orange-warm)}.expect .sl::before{background:var(--orange-warm)}.expect .st{color:white}.expect .ss{color:rgba(255,255,255,.6)}.expect-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px}.expect-card{border-radius:20px;padding:32px 28px;transition:all .4s}.expect-card.month1{background:rgba(232,131,42,.08);border:1px solid rgba(232,131,42,.2)}.expect-card.month3{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}.expect-card.month6{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}.expect-card:hover{transform:translateY(-4px)}.expect-card.month1:hover{box-shadow:0 12px 40px rgba(232,131,42,.15)}.expect-period{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:16px}.expect-card.month1 .expect-period{color:var(--orange-warm)}.expect-card.month3 .expect-period, .expect-card.month6 .expect-period{color:rgba(255,255,255,.5)}.expect-card h4{font-family:'Playfair Display',serif;font-size:20px;color:white;margin-bottom:14px;font-weight:600}.expect-list{display:flex;flex-direction:column;gap:10px}.expect-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:rgba(255,255,255,.7);line-height:1.5}.expect-item .ei{flex-shrink:0;margin-top:2px}.expect-note{margin-top:32px;text-align:center;font-size:14px;color:rgba(255,255,255,.45);font-style:italic;line-height:1.6;max-width:600px;margin-left:auto;margin-right:auto}.expect-note strong{color:rgba(255,255,255,.7)}/* PRICING */
        .pricing{padding:100px 60px;background:var(--cream-dark)}.pricing-inner{max-width:1000px;margin:0 auto}.pricing-cards{display:grid;grid-template-columns:1fr 1fr;gap:28px}.pc{border-radius:28px;padding:44px 36px;position:relative;overflow:hidden;transition:all .4s}.pc.std{background:white;border:2px solid #eee}.pc.std:hover{border-color:var(--blue-light);box-shadow:0 12px 40px rgba(0,0,0,.06);transform:translateY(-4px)}.pc.pro{background:linear-gradient(145deg,var(--blue-deep),var(--blue));color:white}.pc.pro::before{content:'';position:absolute;top:-40%;right:-20%;width:300px;height:300px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.pc.pro:hover{transform:translateY(-4px);box-shadow:0 16px 50px rgba(15,52,96,.3)}.pc-badge{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:5px 14px;border-radius:50px;margin-bottom:18px;position:relative;z-index:1}.pc.std .pc-badge{background:var(--blue-light);color:var(--blue)}.pc.pro .pc-badge{background:var(--orange);color:white}.pc h3{font-family:'Playfair Display',serif;font-size:24px;margin-bottom:6px;position:relative;z-index:1}.pc.std h3{color:var(--blue-deep)}.pc .pc-sub{font-size:14px;margin-bottom:24px;position:relative;z-index:1}.pc.std .pc-sub{color:var(--text-light)}.pc.pro .pc-sub{color:rgba(255,255,255,.6)}.pc-amount{display:flex;align-items:baseline;gap:4px;margin-bottom:6px;position:relative;z-index:1}.pc-from{font-size:14px}.pc.std .pc-from{color:var(--text-light)}.pc.pro .pc-from{color:rgba(255,255,255,.6)}.pc-num{font-family:'Playfair Display',serif;font-size:52px;font-weight:700;line-height:1}.pc.std .pc-num{color:var(--blue-deep)}.pc.pro .pc-num{color:white}.pc-cur{font-size:22px}.pc.std .pc-cur{color:var(--text-light)}.pc.pro .pc-cur{color:rgba(255,255,255,.7)}.pc-type{font-size:13px;margin-bottom:28px;position:relative;z-index:1}.pc.std .pc-type{color:var(--text-light)}.pc.pro .pc-type{color:rgba(255,255,255,.5)}.pc-feats{display:flex;flex-direction:column;gap:12px;margin-bottom:28px;position:relative;z-index:1}.pc-feat{display:flex;align-items:center;gap:10px;font-size:14px}.pc.std .pc-feat{color:var(--text)}.pc.pro .pc-feat{color:rgba(255,255,255,.8)}.pc-feat .ck{font-weight:700}.pc.std .pc-feat .ck{color:#2E7D32}.pc.pro .pc-feat .ck{color:var(--orange-warm)}.pc-btn{display:block;text-align:center;padding:16px;border-radius:50px;font-size:16px;font-weight:700;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;width:100%;position:relative;z-index:1}.pc.std .pc-btn{background:var(--blue);color:white}.pc.std .pc-btn:hover{background:var(--blue-deep);transform:translateY(-2px);box-shadow:0 6px 20px rgba(27,79,138,.25)}.pc.pro .pc-btn{background:var(--orange);color:white}.pc.pro .pc-btn:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.4)}.pc-g{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:14px;font-size:12px;position:relative;z-index:1}.pc.std .pc-g{color:var(--text-light)}.pc.pro .pc-g{color:rgba(255,255,255,.45)}/* FAQ */
        .faq{padding:100px 60px}.faq-inner{max-width:800px;margin:0 auto}.faq-list{display:flex;flex-direction:column;gap:12px}.fi{background:white;border-radius:18px;overflow:hidden;border:1px solid transparent;transition:all .3s}.fi.open{border-color:rgba(232,131,42,.2);box-shadow:0 8px 28px rgba(0,0,0,.04)}.fq{display:flex;align-items:center;justify-content:space-between;padding:22px 28px;cursor:pointer;gap:16px;font-size:16px;font-weight:600;color:var(--blue-deep);background:none;border:none;width:100%;text-align:left;font-family:'DM Sans',sans-serif;transition:color .3s}.fq:hover{color:var(--orange)}.ft{width:32px;height:32px;border-radius:50%;background:var(--orange-light);display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--orange);flex-shrink:0;transition:all .3s}.fi.open .ft{background:var(--orange);color:white;transform:rotate(45deg)}.fa{max-height:0;overflow:hidden;transition:max-height .4s ease,padding .4s ease;padding:0 28px}.fi.open .fa{max-height:350px;padding:0 28px 24px}.fa p{font-size:15px;color:var(--text-light);line-height:1.75}/* CTA */
        .cta{padding:80px 60px 100px;text-align:center}.cta-box{max-width:800px;margin:0 auto;background:linear-gradient(135deg,var(--blue-deep),var(--blue));border-radius:32px;padding:70px 60px;position:relative;overflow:hidden}.cta-box::before{content:'';position:absolute;top:-50%;right:-20%;width:400px;height:400px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.cta-box h2{font-family:'Playfair Display',serif;font-size:36px;color:white;margin-bottom:16px;position:relative;z-index:1}.cta-box p{color:rgba(255,255,255,.7);font-size:17px;margin-bottom:32px;position:relative;z-index:1;line-height:1.6}.cta-box .bp{position:relative;z-index:1;font-size:17px;padding:18px 40px}.cta-hw{font-family:'Caveat',cursive;color:var(--orange-warm);font-size:22px;margin-top:24px;position:relative;z-index:1}

        

        @media(max-width:900px){
.visi-hero{padding:60px 24px 60px}.hero-inner{grid-template-columns:1fr;gap:40px}.visi-hero h1{font-size:34px}.hero-vis{order:-1}.honesty-grid, .expect-grid{grid-template-columns:1fr}.services-grid{grid-template-columns:1fr}.stats-grid{grid-template-columns:1fr;gap:24px}.pricing-cards{grid-template-columns:1fr}.pstep{grid-template-columns:60px 1fr;gap:20px}.pstep-marker{width:60px;height:60px;font-size:22px}.process-line{left:29px}.nav-links{display:none}.honesty, .stats, .services, .process, .expect, .pricing, .faq{padding:60px 24px}.st{font-size:32px}.cta-box{padding:40px 24px}.cta-box h2{font-size:28px}
        }
      
`}</style>

      {/* HERO */}
      <section className="visi-hero">
        <div className="hero-inner">
          <div className="hero-txt">
            <div className="hero-bc">
              <a href="#">Accueil</a><span>›</span><a href="#">Mes services</a><span>›</span><span>Visibilité locale</span>
            </div>
            <h1>Soyez trouvé par ceux<br />qui vous cherchent <span className="hl">vraiment</span>.</h1>
            <p>
              Vos futurs clients tapent "plombier Le Barp" ou "boulangerie près de moi" sur Google.
              Si vous n'apparaissez pas, c'est votre concurrent qui décroche le téléphone.
              <strong> Je vous aide à changer ça.</strong>
            </p>
            <div className="hero-badges">
              <div className="hb"><div className="hbi hbi-o">🔍</div>Audit gratuit</div>
              <div className="hb"><div className="hbi hbi-b">📊</div>Résultats sous 3 à 4 mois</div>
              <div className="hb"><div className="hbi hbi-g">📋</div>Rapport mensuel inclus</div>
            </div>
            <div className="hero-acts">
              <Link to="/contact" className="bp">Demander mon audit gratuit →</Link>
              <button className="bo">Comment ça marche ? ↓</button>
            </div>
          </div>

          <div className="hero-vis">
            <div className="map-mock">
              <div className="map-search">
                <span className="map-search-icon">🔍</span>
                <span className="map-search-text">plombier le barp</span>
              </div>
              <div className="map-area">
                <span className="map-pin">📍</span>
              </div>
              <div className="map-results">
                <div className="map-result">
                  <div className="mr-rank mr-1">1</div>
                  <div className="mr-info">
                    <div className="mr-name" style={{ color: "var(--orange)" }}>Votre entreprise ⭐</div>
                    <div className="mr-detail">4.9 ★★★★★ · Le Barp · Ouvert</div>
                  </div>
                </div>
                <div className="map-result">
                  <div className="mr-rank mr-2">2</div>
                  <div className="mr-info">
                    <div className="mr-name">Concurrent A</div>
                    <div className="mr-detail">4.2 ★★★★ · Salles</div>
                  </div>
                </div>
                <div className="map-result">
                  <div className="mr-rank mr-3">3</div>
                  <div className="mr-info">
                    <div className="mr-name">Concurrent B</div>
                    <div className="mr-detail">3.8 ★★★ · Belin-Béliet</div>
                  </div>
                </div>
              </div>
              <div className="map-float f1">
                <div className="mfi" style={{ background: "#E8F5E9" }}>📈</div>
                <div><strong>+180% de vues</strong><span>en 3 mois</span></div>
              </div>
              <div className="map-float f2">
                <div className="mfi" style={{ background: "var(--orange-light)" }}>📞</div>
                <div><strong>+12 appels/mois</strong><span>via Google</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HONNÊTETÉ SECTION */}
      <section className="honesty" ref={r("honesty")}>
        <div className="honesty-inner">
          <div className="honesty-grid">
            <div className={`honesty-text fu ${v("honesty") ? "vis" : ""}`}>
              <div className="sl">Mon approche honnête</div>
              <h3>Je ne vous vendrai<br />jamais du rêve.</h3>
              <p>
                Le référencement local, ce n'est pas de la magie. <strong>Personne ne peut vous garantir
                la première place sur Google</strong> — et quiconque vous promet ça vous ment.
              </p>
              <p>
                Ce que je <em>peux</em> vous promettre : un travail sérieux, des actions concrètes,
                et une transparence totale sur ce qui fonctionne et ce qui prend du temps.
                Je vous montre les chiffres, je vous explique ce que je fais, et on avance ensemble.
              </p>
              <p>
                <strong>Mon rôle, c'est de mettre toutes les chances de votre côté</strong> — pas de vous
                vendre une recette miracle.
              </p>
              <div className="honesty-sig">— L'honnêteté, c'est mon meilleur argument commercial.</div>
            </div>

            <div className={`honesty-cards fu d1 ${v("honesty") ? "vis" : ""}`}>
              <div className="hcard myth">
                <div className="hcard-label">❌ Ce qu'on vous vend ailleurs</div>
                <h4>"Première page Google garantie en 30 jours"</h4>
                <p>Impossible à garantir. Google décide seul de son classement. Quiconque promet ça n'est pas sérieux.</p>
              </div>
              <div className="hcard truth">
                <div className="hcard-label">✓ Ce que je vous dis</div>
                <h4>"Je vais optimiser chaque levier pour maximiser vos chances"</h4>
                <p>Fiche Google, avis, annuaires, mots-clés : un travail méthodique avec des résultats mesurables sous 3 à 4 mois.</p>
              </div>
              <div className="hcard myth">
                <div className="hcard-label">❌ Ce qu'on vous vend ailleurs</div>
                <h4>"500€/mois pour un référencement premium"</h4>
                <p>Des abonnements mensuels chers pour des actions que vous ne comprenez pas et ne pouvez pas vérifier.</p>
              </div>
              <div className="hcard truth">
                <div className="hcard-label">✓ Ce que je vous dis</div>
                <h4>"Voici exactement ce que je fais, et pourquoi"</h4>
                <p>Un rapport clair chaque mois. Vous voyez les actions, les chiffres, les progrès. Zéro zone d'ombre.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats" ref={r("stats")}>
        <div className="stats-inner">
          <div className={`stats-grid fu ${v("stats") ? "vis" : ""}`}>
            {[
              { num: "46%", label: "des recherches Google ont une intention locale", src: "Source : Google" },
              { num: "88%", label: "des recherches locales sur mobile mènent à une visite ou un appel sous 24h", src: "Source : Nectafy" },
              { num: "76%", label: "des personnes qui cherchent \"près de moi\" visitent un commerce dans la journée", src: "Source : Think with Google" }
            ].map((s, i) => (
              <div key={i} className="stat-item" style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-source">{s.src}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" ref={r("services")}>
        <div className="services-inner">
          <div className={`fu ${v("services") ? "vis" : ""}`}>
            <div className="sl">Mes services</div>
            <div className="st">Ce que je fais concrètement<br />pour votre visibilité.</div>
            <div className="ss">Pas de formules vagues. Voici les actions précises que je mets en place pour que vos clients vous trouvent.</div>
          </div>
          <div className="services-grid">
            {[
              {
                icon: "📍", cls: "si1", title: "Google Business Profile",
                desc: "Création ou optimisation complète de votre fiche Google pour apparaître dans les recherches locales et sur Google Maps.",
                feats: ["Description optimisée avec vos mots-clés", "Photos professionnelles & catégories", "Horaires, services, zone d'intervention", "Stratégie de réponse aux avis"],
                honest: "Une fiche bien faite ne garantit pas la 1ère place, mais c'est la base indispensable. Sans ça, vous êtes invisible."
              },
              {
                icon: "🎯", cls: "si2", title: "Référencement local (SEO)",
                desc: "Optimisation de votre présence pour les recherches géolocalisées : les mots-clés que vos vrais clients tapent.",
                feats: ["Recherche de mots-clés locaux pertinents", "Optimisation des balises de votre site", "Cohérence NAP (Nom, Adresse, Téléphone)", "Suivi de positionnement mensuel"],
                honest: "Le SEO local est un travail de fond. Les résultats arrivent progressivement — pas du jour au lendemain."
              },
              {
                icon: "📋", cls: "si3", title: "Annuaires & citations",
                desc: "Inscription sur les annuaires locaux et plateformes pertinentes pour renforcer votre crédibilité aux yeux de Google.",
                feats: ["Pages Jaunes, Yelp, 118 712…", "Annuaires spécialisés de votre métier", "Vérification et correction des infos existantes", "Cohérence sur toutes les plateformes"],
                honest: "Les annuaires seuls ne font pas de miracles, mais ils renforcent le signal que Google reçoit sur votre activité."
              }
            ].map((s, i) => (
              <div key={i} className={`svc-card fu d${i + 1} ${v("services") ? "vis" : ""}`}>
                <div className={`svc-icon ${s.cls}`}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="svc-list">
                  {s.feats.map((f, j) => <div key={j} className="svc-feat"><span className="ck">✓</span>{f}</div>)}
                </div>
                <div className="svc-honest">{s.honest}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process" ref={r("process")}>
        <div className="process-inner">
          <div className={`fu ${v("process") ? "vis" : ""}`}>
            <div className="sl">Comment ça marche</div>
            <div className="st">Un suivi clair, pas<br />une boîte noire.</div>
            <div className="ss">À chaque étape, vous savez exactement ce que je fais et pourquoi. Pas de jargon, pas de mystère.</div>
          </div>
          <div className="process-timeline">
            <div className="process-line"></div>
            {[
              {
                n: "01", t: "Audit & état des lieux",
                d: "J'analyse votre présence en ligne actuelle : fiche Google, site web, annuaires, avis, positionnement. Je vous dis clairement où vous en êtes, sans enjoliver.",
                tag: "🔍 Audit offert, sans engagement"
              },
              {
                n: "02", t: "Plan d'action personnalisé",
                d: "Je vous présente les actions concrètes que je vais mettre en place, avec un calendrier réaliste. Vous validez avant que je commence quoi que ce soit.",
                tag: "📋 Vous validez tout avant"
              },
              {
                n: "03", t: "Mise en œuvre",
                d: "Optimisation de votre fiche Google, inscriptions annuaires, corrections SEO, stratégie d'avis. Chaque action est documentée et expliquée.",
                tag: "💬 Je vous explique tout au fur et à mesure"
              },
              {
                n: "04", t: "Rapport & suivi mensuel",
                d: "Chaque mois, vous recevez un rapport clair avec vos chiffres : vues, clics, appels, positionnement. On ajuste ensemble si besoin.",
                tag: "📊 Des vrais chiffres, pas du blabla"
              }
            ].map((s, i) => (
              <div key={i} className={`pstep fu d${Math.min(i, 3)} ${v("process") ? "vis" : ""}`}>
                <div className="pstep-marker">{s.n}</div>
                <div className="pstep-content">
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                  <div className="pstep-tag honest">{s.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À QUOI S'ATTENDRE — timeline réaliste */}
      <section className="expect" ref={r("expect")}>
        <div className="expect-inner">
          <div className={`fu ${v("expect") ? "vis" : ""}`}>
            <div className="sl">À quoi s'attendre</div>
            <div className="st">Des résultats progressifs,<br />pas des promesses en l'air.</div>
            <div className="ss">Le référencement local prend du temps. Voici une timeline honnête de ce que vous pouvez espérer.</div>
          </div>
          <div className={`expect-grid fu d1 ${v("expect") ? "vis" : ""}`}>
            <div className="expect-card month1">
              <div className="expect-period">Mois 1-2</div>
              <h4>Les fondations</h4>
              <div className="expect-list">
                <div className="expect-item"><span className="ei">✓</span>Fiche Google créée ou optimisée</div>
                <div className="expect-item"><span className="ei">✓</span>Annuaires principaux inscrits</div>
                <div className="expect-item"><span className="ei">✓</span>Premiers ajustements SEO</div>
                <div className="expect-item"><span className="ei">⏳</span>Peu de changement visible encore — c'est normal</div>
              </div>
            </div>
            <div className="expect-card month3">
              <div className="expect-period">Mois 3-4</div>
              <h4>Les premiers signaux</h4>
              <div className="expect-list">
                <div className="expect-item"><span className="ei">📈</span>Augmentation des vues sur votre fiche</div>
                <div className="expect-item"><span className="ei">📈</span>Premiers appels et clics via Google</div>
                <div className="expect-item"><span className="ei">📈</span>Amélioration du positionnement local</div>
                <div className="expect-item"><span className="ei">📊</span>Premier rapport mensuel détaillé</div>
              </div>
            </div>
            <div className="expect-card month6">
              <div className="expect-period">Mois 5-6</div>
              <h4>Les résultats concrets</h4>
              <div className="expect-list">
                <div className="expect-item"><span className="ei">🎯</span>Visibilité locale nettement améliorée</div>
                <div className="expect-item"><span className="ei">📞</span>Flux régulier d'appels et contacts</div>
                <div className="expect-item"><span className="ei">⭐</span>Avis clients qui s'accumulent</div>
                <div className="expect-item"><span className="ei">💪</span>Base solide pour continuer à grandir</div>
              </div>
            </div>
          </div>
          <div className={`expect-note fu d2 ${v("expect") ? "vis" : ""}`}>
            <strong>Note importante :</strong> ces résultats varient selon votre secteur d'activité,
            votre zone géographique et la concurrence locale. Je vous donnerai une estimation réaliste
            dès l'audit initial — pas de fausse promesse.
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing" id="tarifs" ref={r("pricing")}>
        <div className="pricing-inner">
          <div className={`fu ${v("pricing") ? "vis" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Tarifs</div>
            <div className="st">Clair, simple, sans piège.</div>
            <div className="ss" style={{ margin: "0 auto" }}>Deux formules selon vos besoins. Pas d'abonnement obligatoire, pas de petites lignes.</div>
          </div>
          <div className={`pricing-cards fu d1 ${v("pricing") ? "vis" : ""}`}>
            <div className="pc std">
              <div className="pc-badge">Intervention unique</div>
              <h3>Pack Démarrage</h3>
              <div className="pc-sub">Poser les bases de votre visibilité</div>
              <div className="pc-amount"><span className="pc-num">400</span><span className="pc-cur">€</span></div>
              <div className="pc-type">Paiement unique</div>
              <div className="pc-feats">
                {[
                  "Audit complet de votre présence",
                  "Création/optimisation fiche Google",
                  "Inscription sur 5 annuaires locaux",
                  "Rapport détaillé + recommandations",
                  "1 session de conseil (30 min)"
                ].map((f, i) => <div key={i} className="pc-feat"><span className="ck">✓</span>{f}</div>)}
              </div>
              <Link to="/contact" className="pc-btn">Choisir ce pack →</Link>
              <div className="pc-g">🔒 Idéal pour démarrer ou tester</div>
            </div>
            <div className="pc pro">
              <div className="pc-badge">Suivi continu</div>
              <h3>Pack Visibilité</h3>
              <div className="pc-sub">Un accompagnement dans la durée</div>
              <div className="pc-amount"><span className="pc-num">180</span><span className="pc-cur">€</span><span className="pc-from" style={{ marginLeft: 4 }}>/mois</span></div>
              <div className="pc-type">Engagement 3 mois minimum</div>
              <div className="pc-feats">
                {[
                  "Tout le Pack Démarrage inclus",
                  "Optimisation continue de votre fiche",
                  "Suivi et réponse aux avis Google",
                  "Rapport mensuel avec vos statistiques",
                  "Ajustements SEO local chaque mois",
                  "Support prioritaire par téléphone"
                ].map((f, i) => <div key={i} className="pc-feat"><span className="ck">✓</span>{f}</div>)}
              </div>
              <Link to="/contact" className="pc-btn">Demander un devis →</Link>
              <div className="pc-g">🔒 Résiliable après 3 mois, sans frais</div>
            </div>
          </div>
          <div className={`fu d2 ${v("pricing") ? "vis" : ""}`} style={{ textAlign: "center", marginTop: 28 }}>
            <p style={{ fontSize: 15, color: "var(--text-light)", lineHeight: 1.7 }}>
              <strong style={{ color: "var(--blue-deep)" }}>Pas sûr de ce qu'il vous faut ?</strong> L'audit est gratuit et sans engagement.
              <br />On en discute, et je vous dis honnêtement si ça vaut le coup pour votre situation.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq" ref={r("faq")}>
        <div className="faq-inner">
          <div className={`fu ${v("faq") ? "vis" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Questions fréquentes</div>
            <div className="st">Les vraies questions<br />que vous vous posez.</div>
          </div>
          <div className={`faq-list fu d1 ${v("faq") ? "vis" : ""}`}>
            {[
              {
                q: "Pouvez-vous me garantir la première place sur Google ?",
                a: "Non, et personne ne le peut honnêtement. Google utilise plus de 200 critères pour classer les résultats, et seul Google décide. Ce que je peux vous garantir, c'est un travail sérieux et méthodique qui va considérablement améliorer vos chances d'être bien positionné. Et je vous montre les chiffres chaque mois pour que vous puissiez juger par vous-même."
              },
              {
                q: "En combien de temps vais-je voir des résultats ?",
                a: "Les premiers résultats sont généralement visibles sous 3 à 4 mois. Votre fiche Google peut commencer à remonter assez rapidement, mais le référencement local est un travail de fond. Les effets s'accumulent avec le temps et sont durables. Je serai transparent avec vous sur ce qui avance et ce qui prend plus de temps que prévu."
              },
              {
                q: "Qu'est-ce que Google Business Profile exactement ?",
                a: "C'est la fiche gratuite de Google qui permet à votre entreprise d'apparaître dans les recherches locales et sur Google Maps. Elle affiche vos horaires, adresse, photos, avis clients et permet aux prospects de vous appeler ou de trouver votre itinéraire directement. C'est souvent le premier contact entre un client et votre entreprise."
              },
              {
                q: "Dois-je avoir un site web pour en bénéficier ?",
                a: "Non, pas obligatoirement. Une fiche Google bien optimisée peut suffire pour commencer — c'est d'ailleurs l'objectif du Pack Démarrage. Cela dit, avoir un site web renforce considérablement votre crédibilité et votre référencement. Si vous n'en avez pas, on peut en discuter, mais je ne vous forcerai jamais à en prendre un si ce n'est pas nécessaire pour vous."
              },
              {
                q: "Quelle est la différence entre le Pack Démarrage et le Pack Visibilité ?",
                a: "Le Pack Démarrage est une intervention unique : je mets en place les bases (fiche Google, annuaires, audit). Le Pack Visibilité est un suivi mensuel avec des optimisations continues, le suivi de vos avis et un rapport chaque mois. Si vous débutez, le Pack Démarrage est un bon point de départ. Si vous voulez vraiment investir dans votre visibilité sur la durée, le Pack Visibilité vous apportera des résultats plus solides."
              },
              {
                q: "Pourquoi un engagement de 3 mois sur le Pack Visibilité ?",
                a: "Parce que le référencement local prend du temps. En dessous de 3 mois, il est difficile de voir des résultats significatifs et de juger si le travail porte ses fruits. Ce n'est pas pour vous piéger — c'est pour que notre collaboration ait vraiment le temps de donner des résultats concrets. Après les 3 mois, vous êtes libre d'arrêter à tout moment."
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
        <div className={`cta-box fu ${v("cta") ? "vis" : ""}`}>
          <h2>Envie de savoir où vous en êtes ?</h2>
          <p>
            L'audit de votre visibilité locale est gratuit et sans engagement.<br />
            Je vous dis honnêtement ce qui va, ce qui ne va pas, et ce qu'on peut faire ensemble.
          </p>
          <Link to="/contact" className="bp">Demander mon audit gratuit →</Link>
          <div className="cta-hw">Pas de blabla. Juste la vérité sur votre visibilité.</div>
        </div>
      </section>

    </div>
  );
};

export default VisibilitePage;
