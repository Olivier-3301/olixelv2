import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const QuiSuisJePage = () => {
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
          if (entry.isIntersecting)
            setVisibleSections((p) => ({ ...p, [entry.target.dataset.section]: true }));
        });
      },
      { threshold: 0.1 }
    );
    Object.values(sectionRefs.current).forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  const r = (n) => (el) => { if (el) { el.dataset.section = n; sectionRefs.current[n] = el; } };
  const vi = (n) => visibleSections[n];

  return (
    <div>
      <style>{`
        }
        }/* HERO — PERSONAL */
.about-hero{padding:80px 60px 80px;position:relative;overflow:hidden;background:linear-gradient(170deg,var(--cream) 0%,var(--orange-light) 40%,var(--cream) 100%)}.about-hero::before{content:'';position:absolute;top:-100px;left:-80px;width:500px;height:500px;background:radial-gradient(circle,rgba(232,131,42,.1) 0%,transparent 65%);border-radius:50%}.hero-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:.85fr 1.15fr;gap:70px;align-items:center;position:relative;z-index:2}/* HERO PHOTO */
        .hero-photo-side{animation:fadeUp 1s .2s ease both}.hero-photo-wrap{position:relative;max-width:380px;margin:0 auto}.hero-photo-frame{width:100%;aspect-ratio:3/3.8;border-radius:28px;overflow:hidden;background:linear-gradient(135deg,var(--blue-light) 0%,var(--cream-dark) 100%);box-shadow:0 24px 60px rgba(27,79,138,.12);position:relative;display:flex;align-items:center;justify-content:center}.hero-photo-placeholder{display:flex;flex-direction:column;align-items:center;gap:12px;color:var(--blue);opacity:.4}.hero-photo-placeholder svg{width:64px;height:64px}.hero-photo-placeholder span{font-size:14px;font-weight:500}.hero-xp-badge{position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);background:var(--orange);color:white;padding:12px 28px;border-radius:50px;font-size:15px;font-weight:700;box-shadow:0 8px 24px rgba(232,131,42,.3);white-space:nowrap;display:flex;align-items:center;gap:8px}.hero-decor{position:absolute;top:-16px;right:-16px;background:white;border-radius:16px;padding:14px 18px;box-shadow:0 8px 28px rgba(0,0,0,.07);animation:float 3s ease-in-out infinite}
        }.hero-decor-2{position:absolute;bottom:40px;left:-24px;background:white;border-radius:16px;padding:14px 18px;box-shadow:0 8px 28px rgba(0,0,0,.07);animation:float 3s 1.5s ease-in-out infinite}.hd-icon{font-size:20px;margin-right:8px}.hd-text{font-size:13px;font-weight:600;color:var(--blue-deep)}.hd-sub{font-size:11px;color:var(--text-light)}/* HERO TEXT */
        .hero-text{animation:fadeUp .8s .3s ease both}.hero-bc{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--text-light);margin-bottom:24px}.hero-bc a{color:var(--orange);text-decoration:none;font-weight:500}.hero-bc a:hover{text-decoration:underline}.hero-hello{font-family:'Caveat',cursive;font-size:26px;color:var(--orange);margin-bottom:8px}.about-hero h1{font-family:'Playfair Display',serif;font-size:46px;line-height:1.15;color:var(--blue-deep);margin-bottom:24px;font-weight:600}.about-hero h1 .hl{color:var(--orange);position:relative}.about-hero h1 .hl::after{content:'';position:absolute;bottom:2px;left:0;right:0;height:12px;background:rgba(232,131,42,.15);z-index:-1;border-radius:4px}.hero-intro{font-size:18px;line-height:1.8;color:var(--text-light);margin-bottom:28px}.hero-intro strong{color:var(--text)}.hero-tags{display:flex;gap:10px;flex-wrap:wrap}.hero-tag{display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:50px;background:white;font-size:13px;font-weight:600;color:var(--blue-deep);box-shadow:0 2px 10px rgba(0,0,0,.04)}.hero-tag span{font-size:16px}/* SECTION LABELS */
        .sl{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--orange);margin-bottom:16px}.sl::before{content:'';width:30px;height:2px;background:var(--orange);display:block}.st{font-family:'Playfair Display',serif;font-size:42px;color:var(--blue-deep);margin-bottom:20px;font-weight:600;line-height:1.2}.ss{font-size:18px;color:var(--text-light);max-width:620px;line-height:1.7;margin-bottom:60px}/* STORY / PARCOURS */
        .story{padding:100px 60px;position:relative}.story-inner{max-width:1200px;margin:0 auto}.story-grid{display:grid;grid-template-columns:1fr 1.3fr;gap:80px;align-items:start}.story-sticky{position:sticky;top:120px}/* TIMELINE */
        .timeline{position:relative;padding-left:40px}.timeline::before{content:'';position:absolute;left:11px;top:8px;bottom:8px;width:2px;background:linear-gradient(180deg,var(--orange) 0%,var(--blue-light) 50%,var(--orange-light) 100%)}.tl-item{position:relative;padding-bottom:40px}.tl-item:last-child{padding-bottom:0}.tl-dot{position:absolute;left:-40px;top:4px;width:24px;height:24px;border-radius:50%;background:white;border:3px solid var(--orange);display:flex;align-items:center;justify-content:center;z-index:2;transition:all .3s}.tl-dot-inner{width:10px;height:10px;border-radius:50%;background:var(--orange)}.tl-item:hover .tl-dot{transform:scale(1.2);box-shadow:0 0 20px rgba(232,131,42,.2)}.tl-year{font-family:'Caveat',cursive;font-size:20px;font-weight:700;color:var(--orange);margin-bottom:4px}.tl-title{font-size:18px;font-weight:700;color:var(--blue-deep);margin-bottom:6px}.tl-desc{font-size:15px;color:var(--text-light);line-height:1.7}.tl-badge{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:12px;font-weight:600;padding:5px 12px;border-radius:8px;background:var(--orange-light);color:var(--orange)}/* PHILOSOPHY */
        .philosophy{padding:100px 60px;background:var(--blue-deep);position:relative;overflow:hidden}.philosophy::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='.03' stroke-width='1'/%3E%3C/svg%3E");opacity:.5}.philosophy-inner{max-width:1000px;margin:0 auto;position:relative;z-index:1}.philosophy .sl{color:var(--orange-warm)}.philosophy .sl::before{background:var(--orange-warm)}.philosophy .st{color:white}.philosophy .ss{color:rgba(255,255,255,.6)}.philo-quote{font-family:'Playfair Display',serif;font-size:32px;color:white;line-height:1.4;text-align:center;margin-bottom:32px;font-weight:400;font-style:italic;position:relative;padding:0 40px}.philo-quote::before, .philo-quote::after{content:'"';font-size:72px;color:var(--orange);opacity:.3;font-style:normal;font-family:'Playfair Display',serif;line-height:1;position:absolute}.philo-quote::before{top:-10px;left:0}.philo-quote::after{content:'"';bottom:-30px;right:0}.philo-sig{text-align:center;font-family:'Caveat',cursive;font-size:24px;color:var(--orange-warm);margin-bottom:60px}.philo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.philo-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:32px 28px;transition:all .4s;cursor:default;text-align:center}.philo-card:hover{background:rgba(255,255,255,.1);border-color:rgba(232,131,42,.3);transform:translateY(-4px)}.philo-icon{font-size:36px;margin-bottom:16px}.philo-card h3{font-family:'Playfair Display',serif;font-size:20px;color:white;margin-bottom:10px;font-weight:600}.philo-card p{font-size:14.5px;color:rgba(255,255,255,.6);line-height:1.65}/* WHY — le choix */
        .why-section{padding:100px 60px;background:var(--cream-dark)}.why-inner{max-width:1200px;margin:0 auto}.why-layout{display:grid;grid-template-columns:1.2fr 1fr;gap:60px;align-items:center}.why-text h3{font-family:'Playfair Display',serif;font-size:34px;color:var(--blue-deep);margin-bottom:24px;line-height:1.3}.why-text p{font-size:16px;line-height:1.8;color:var(--text-light);margin-bottom:16px}.why-text p strong{color:var(--text)}.why-text .hw{font-family:'Caveat',cursive;font-size:24px;color:var(--orange);margin-top:20px}.why-cards{display:flex;flex-direction:column;gap:16px}.why-card{background:white;border-radius:20px;padding:24px 28px;display:flex;align-items:flex-start;gap:18px;transition:all .3s;border:1px solid transparent}.why-card:hover{border-color:rgba(232,131,42,.15);transform:translateX(4px);box-shadow:0 8px 28px rgba(0,0,0,.04)}.wc-icon{width:50px;height:50px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0}.wc1{background:var(--orange-light)}.wc2{background:var(--blue-light)}.wc3{background:#E8F5E9}.wc4{background:#FFF3E0}.why-card h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:4px}.why-card p{font-size:14px;color:var(--text-light);line-height:1.55;margin:0}/* CHIFFRES */
        .numbers{padding:80px 60px;background:white}.numbers-inner{max-width:1200px;margin:0 auto}.numbers-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:32px}.number-item{text-align:center;padding:32px 20px;border-radius:24px;background:var(--cream);transition:all .3s}.number-item:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(0,0,0,.05)}.number-val{font-family:'Playfair Display',serif;font-size:48px;font-weight:700;color:var(--orange);line-height:1;margin-bottom:8px}.number-label{font-size:14px;color:var(--text-light);line-height:1.4}.number-note{font-size:12px;color:var(--text-light);opacity:.6;margin-top:4px;font-style:italic}/* HUMAN TOUCH — ce qu'on ne voit pas dans un CV */
        .human{padding:100px 60px}.human-inner{max-width:900px;margin:0 auto;text-align:center}.human .st{text-align:center}.human .ss{text-align:center;margin-left:auto;margin-right:auto}.human-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;text-align:left}.human-item{background:white;border-radius:20px;padding:28px;display:flex;align-items:flex-start;gap:16px;transition:all .3s}.human-item:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(0,0,0,.05)}.hi-emoji{font-size:28px;flex-shrink:0;margin-top:2px}.human-item h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:4px}.human-item p{font-size:14px;color:var(--text-light);line-height:1.6}/* CTA */
        .cta{padding:80px 60px 100px;text-align:center}.cta-box{max-width:800px;margin:0 auto;background:linear-gradient(135deg,var(--blue-deep),var(--blue));border-radius:32px;padding:70px 60px;position:relative;overflow:hidden}.cta-box::before{content:'';position:absolute;top:-50%;right:-20%;width:400px;height:400px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.cta-box h2{font-family:'Playfair Display',serif;font-size:36px;color:white;margin-bottom:16px;position:relative;z-index:1}.cta-box p{color:rgba(255,255,255,.7);font-size:17px;margin-bottom:32px;position:relative;z-index:1;line-height:1.6}.bp{display:inline-flex;align-items:center;gap:8px;background:var(--orange);color:white;padding:18px 40px;border-radius:50px;font-size:17px;font-weight:600;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;position:relative;z-index:1}.bp:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.35)}.cta-hw{font-family:'Caveat',cursive;color:var(--orange-warm);font-size:22px;margin-top:24px;position:relative;z-index:1}

        

        @media(max-width:900px){
.about-hero{padding:60px 24px 60px}.hero-inner{grid-template-columns:1fr;gap:40px}.about-hero h1{font-size:34px}.hero-photo-side{order:-1;display:flex;justify-content:center}.hero-photo-wrap{max-width:260px}.hero-decor, .hero-decor-2{display:none}.story-grid{grid-template-columns:1fr}.story-sticky{position:static}.philo-grid{grid-template-columns:1fr}.why-layout{grid-template-columns:1fr}.numbers-grid{grid-template-columns:1fr 1fr}.human-grid{grid-template-columns:1fr}.nav-links{display:none}.story, .philosophy, .why-section, .numbers, .human{padding:60px 24px}.st{font-size:32px}.cta-box{padding:40px 24px}.cta-box h2{font-size:28px}.philo-quote{font-size:24px;padding:0 20px}
        }
      
`}</style>

      {/* HERO */}
      <section className="about-hero">
        <div className="hero-inner">
          <div className="hero-photo-side">
            <div className="hero-photo-wrap">
              <div className="hero-photo-frame">
                <img src="/images/olivier.jpg" alt="Olivier — OLIXEL" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="hero-xp-badge">⚡ Plus de 25 ans dans le web</div>
              <div className="hero-decor">
                <span className="hd-icon">🤝</span>
                <div>
                  <div className="hd-text">Interlocuteur unique</div>
                  <div className="hd-sub">Du début à la fin</div>
                </div>
              </div>
              <div className="hero-decor-2">
                <span className="hd-icon">📍</span>
                <div>
                  <div className="hd-text">Le Barp</div>
                  <div className="hd-sub">Val de l'Eyre</div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-text">
            <div className="hero-bc">
              <a href="#">Accueil</a><span>›</span><span>Qui suis-je ?</span>
            </div>
            <div className="hero-hello">Enchanté !</div>
            <h1>Moi c'est Olivier,<br />l'humain derrière <span className="hl">OLIXEL</span>.</h1>
            <p className="hero-intro">
              Passionné par le web depuis l'adolescence, je crée des sites internet depuis <strong>plus de 25 ans</strong>.
              Aujourd'hui, j'ai fait le choix de me consacrer entièrement à ce que j'aime le plus :
              <strong> aider les artisans et commerçants</strong> à être visibles en ligne, avec un accompagnement vraiment humain.
            </p>
            <div className="hero-tags">
              <div className="hero-tag"><span>🌐</span> +25 ans de création web</div>
              <div className="hero-tag"><span>🔧</span> Ex-technicien informatique</div>
              <div className="hero-tag"><span>❤️</span> 100% dédié à vous</div>
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS — TIMELINE */}
      <section className="story" ref={r("story")}>
        <div className="story-inner">
          <div className="story-grid">
            <div className={`story-sticky fu ${vi("story") ? "vis" : ""}`}>
              <div className="sl">Mon parcours</div>
              <div className="st">Plus de 25 ans de web.<br />Une philosophie<br />qui n'a pas changé.</div>
              <div className="ss" style={{ marginBottom: 24 }}>
                Les technologies évoluent, les tendances passent.
                Mais une chose reste : un bon site, ça commence par une bonne écoute.
              </div>
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: 22, color: "var(--orange)" }}>
                — J'ai vu le web naître. Je sais ce qui dure.
              </div>
            </div>

            <div className={`timeline fu d1 ${vi("story") ? "vis" : ""}`}>
              <div className="tl-item">
                <div className="tl-dot"><div className="tl-dot-inner"></div></div>
                <div className="tl-year">2001 — J'ai 18 ans</div>
                <div className="tl-title">Mes débuts dans l'informatique et le web</div>
                <div className="tl-desc">
                  Je démonte, je remonte, je répare — et je commence aussi à créer mes premiers sites web,
                  doucement, en autodidacte. L'informatique me passionne, le web me fascine.
                  Je sais déjà que ce sera mon métier.
                </div>
                <div className="tl-badge">🔧 Technicien le jour, webmaster la nuit</div>
              </div>

              <div className="tl-item">
                <div className="tl-dot"><div className="tl-dot-inner"></div></div>
                <div className="tl-year">2004 — J'ai 21 ans</div>
                <div className="tl-title">Les choses deviennent sérieuses</div>
                <div className="tl-desc">
                  La création de sites web n'est plus un hobby — je commence à travailler
                  en partenariat avec des entreprises. Je crée des sites professionnels,
                  j'apprends sur le terrain, et je développe une vraie expertise technique
                  et relationnelle.
                </div>
                <div className="tl-badge">🤝 Premiers partenariats professionnels</div>
              </div>

              <div className="tl-item">
                <div className="tl-dot"><div className="tl-dot-inner"></div></div>
                <div className="tl-year">2004 → 2025</div>
                <div className="tl-title">20 ans en double casquette</div>
                <div className="tl-desc">
                  Pendant 20 ans, je porte deux casquettes : technicien informatique le jour,
                  créateur de sites le reste du temps. Je travaille avec des artisans, des commerçants,
                  des petites structures. Je comprends leurs besoins parce que je les côtoie au quotidien.
                </div>
                <div className="tl-badge">🎯 Des centaines de clients accompagnés</div>
              </div>

              <div className="tl-item">
                <div className="tl-dot"><div className="tl-dot-inner"></div></div>
                <div className="tl-year">2026 — Le grand saut</div>
                <div className="tl-title">OLIXEL est né</div>
                <div className="tl-desc">
                  J'ai pris une décision importante : fermer mon activité de dépannage informatique
                  pour me consacrer à 100% à ce que j'aime le plus — créer des sites web et accompagner
                  les entrepreneurs locaux. Plus de dispersion. Toute mon énergie pour vous.
                </div>
                <div className="tl-badge">🚀 100% dédié à la création web</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="numbers" ref={r("numbers")}>
        <div className="numbers-inner">
          <div className={`numbers-grid fu ${vi("numbers") ? "vis" : ""}`}>
            {[
              { val: "+25", label: "ans dans l'informatique", note: "Depuis 2001" },
              { val: "+25", label: "ans de création web", note: "Depuis 2001" },
              { val: "1", label: "seul interlocuteur", note: "Moi, du début à la fin" },
              { val: "100%", label: "dédié à votre projet", note: "Plus de dépannage, que du web" }
            ].map((n, i) => (
              <div key={i} className="number-item" style={{ transitionDelay: `${i * .1}s` }}>
                <div className="number-val">{n.val}</div>
                <div className="number-label">{n.label}</div>
                <div className="number-note">{n.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="philosophy" ref={r("philo")}>
        <div className="philosophy-inner">
          <div className={`fu ${vi("philo") ? "vis" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Ma philosophie</div>
          </div>
          <div className={`fu d1 ${vi("philo") ? "vis" : ""}`}>
            <div className="philo-quote">
              Le web a beaucoup changé en plus de 25 ans.<br />Ma façon de travailler, non.<br />
              Écouter d'abord. Créer ensuite.
            </div>
            <div className="philo-sig">— Olivier, fondateur d'OLIXEL</div>
          </div>
          <div className={`philo-grid fu d2 ${vi("philo") ? "vis" : ""}`}>
            {[
              {
                icon: "👂", title: "L'écoute avant tout",
                desc: "Je ne démarre jamais un projet sans avoir pris le temps de vraiment comprendre votre métier, vos clients, ce qui vous rend unique. Un bon site naît d'une bonne conversation."
              },
              {
                icon: "🤝", title: "La confiance, pas le contrat",
                desc: "Pas de jargon pour vous impressionner, pas de devis qui gonflent. Je vous explique tout simplement, et je fais ce que je dis. La transparence, c'est non négociable."
              },
              {
                icon: "🌱", title: "La durée, pas le coup",
                desc: "Je ne cherche pas à faire un site et à disparaître. Je construis une relation. Votre site évolue, vos besoins changent — et moi, je suis toujours là."
              }
            ].map((p, i) => (
              <div key={i} className="philo-card" style={{ transitionDelay: `${.3 + i * .12}s` }}>
                <div className="philo-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI J'AI TOUT CHANGÉ */}
      <section className="why-section" ref={r("why")}>
        <div className="why-inner">
          <div className="why-layout">
            <div className={`why-text fu ${vi("why") ? "vis" : ""}`}>
              <div className="sl">Un choix assumé</div>
              <h3>Pourquoi j'ai fermé mon<br />entreprise de dépannage.</h3>
              <p>
                Pendant des années, j'ai jonglé entre le dépannage informatique et la création de sites.
                Les deux me passionnaient, mais je ne pouvais pas donner le meilleur de moi-même
                en étant partout à la fois.
              </p>
              <p>
                <strong>J'ai choisi la création web.</strong> Parce que c'est là que je me sens le plus utile.
                Parce que voir un artisan fier de son site, un commerçant qui reçoit ses premiers appels
                via Google — c'est ça qui me fait vibrer.
              </p>
              <p>
                Aujourd'hui, chaque client a toute mon attention.
                Pas de dossiers en parallèle à la chaîne, pas de rush permanent.
                <strong> Je prends le temps. Et ça se voit dans le résultat.</strong>
              </p>
              <div className="hw">— Moins de clients, mais mieux accompagnés.</div>
            </div>

            <div className={`why-cards fu d1 ${vi("why") ? "vis" : ""}`}>
              {[
                { icon: "🎯", cls: "wc1", title: "Focus total", desc: "Plus de dispersion. Toute mon énergie est consacrée à créer les meilleurs sites possibles." },
                { icon: "⏰", cls: "wc2", title: "Du temps pour vous", desc: "Je ne cours plus entre deux dépannages. Je suis disponible, vraiment." },
                { icon: "🧠", cls: "wc3", title: "Plus de 25 ans d'expérience", desc: "Mon passé de technicien, c'est ma force. Je comprends la technique ET les gens." },
                { icon: "❤️", cls: "wc4", title: "La passion intacte", desc: "Après plus de 25 ans, je suis toujours aussi curieux et passionné. C'est ce qui fait la différence." }
              ].map((c, i) => (
                <div key={i} className="why-card" style={{ transitionDelay: `${.15 + i * .08}s` }}>
                  <div className={`wc-icon ${c.cls}`}>{c.icon}</div>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HUMAN TOUCH */}
      <section className="human" ref={r("human")}>
        <div className="human-inner">
          <div className={`fu ${vi("human") ? "vis" : ""}`}>
            <div className="sl" style={{ justifyContent: "center" }}>Au-delà du CV</div>
            <div className="st">Ce que vous ne lirez pas<br />dans un portfolio.</div>
            <div className="ss">Les compétences techniques, tout le monde peut les lister. Voici ce qui fait vraiment la différence quand on travaille ensemble.</div>
          </div>
          <div className={`human-grid fu d1 ${vi("human") ? "vis" : ""}`}>
            {[
              { emoji: "☕", title: "Je préfère un café à un brief formel", desc: "Les meilleures idées naissent dans une conversation détendue, pas dans un formulaire à remplir." },
              { emoji: "🗣️", title: "Je vous parle comme à un ami", desc: "Pas de jargon technique pour vous impressionner. Si vous ne comprenez pas, c'est moi qui me suis mal exprimé." },
              { emoji: "🔍", title: "Je pose beaucoup de questions", desc: "Avant de toucher un clavier, je veux comprendre votre métier, vos clients, votre histoire. C'est la clé d'un bon site." },
              { emoji: "✋", title: "Je dis non quand c'est nécessaire", desc: "Si une fonctionnalité ne vous servira pas, si un budget est surdimensionné — je vous le dis. Votre intérêt passe avant mon chiffre d'affaires." },
              { emoji: "📱", title: "Je suis vraiment joignable", desc: "Pas de standard, pas de ticket support, pas d'IA qui répond à ma place. Vous m'écrivez, c'est moi qui réponds." },
              { emoji: "🌱", title: "Je grandis avec vous", desc: "Votre activité évolue ? Votre site aussi. Je suis là sur la durée, pas juste pour la livraison." }
            ].map((h, i) => (
              <div key={i} className="human-item" style={{ transitionDelay: `${.15 + i * .06}s` }}>
                <div className="hi-emoji">{h.emoji}</div>
                <div>
                  <h4>{h.title}</h4>
                  <p>{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" ref={r("cta")}>
        <div className={`cta-box fu ${vi("cta") ? "vis" : ""}`}>
          <h2>Envie de travailler avec quelqu'un qui vous écoute vraiment ?</h2>
          <p>Parlons de votre projet. Pas de pitch commercial, juste une conversation pour voir si on est faits pour bosser ensemble.</p>
          <Link to="/contact" className="bp">Discutons autour d'un café ☕ →</Link>
          <div className="cta-hw">Virtuel ou réel, le café est toujours offert.</div>
        </div>
      </section>

    </div>
  );
};

export default QuiSuisJePage;
