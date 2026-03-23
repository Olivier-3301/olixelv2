import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const SiteCommercialPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [activeFeature, setActiveFeature] = useState(0);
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

  const r = (name) => (el) => { if (el) { el.dataset.section = name; sectionRefs.current[name] = el; } };
  const v = (name) => visibleSections[name];

  const features = [
    {
      icon: "🛒", title: "Catalogue produits",
      desc: "Présentez vos produits avec de belles fiches : photos, descriptions, variantes (taille, couleur…), prix. Vos clients naviguent facilement et trouvent ce qu'ils cherchent.",
      visual: { header: "Vos produits", items: ["Savon lavande — 8,50€", "Coffret découverte — 24€", "Bougie artisanale — 12€"] }
    },
    {
      icon: "💳", title: "Paiement sécurisé",
      desc: "Carte bancaire, PayPal, virement… Vos clients paient en toute confiance grâce à un système de paiement sécurisé et conforme aux normes européennes.",
      visual: { header: "Paiement", items: ["Visa / Mastercard ✓", "PayPal ✓", "Virement bancaire ✓"] }
    },
    {
      icon: "📦", title: "Gestion des commandes",
      desc: "Un tableau de bord simple pour suivre vos commandes, gérer les stocks et recevoir une notification à chaque nouvelle vente. Tout est centralisé.",
      visual: { header: "Commandes", items: ["#1042 — Marie D. — Expédiée", "#1043 — Thomas L. — En cours", "#1044 — Sophie M. — Nouvelle !"] }
    },
    {
      icon: "🏪", title: "Click & Collect",
      desc: "Vos clients commandent en ligne et récupèrent en boutique. Idéal pour les commerçants locaux qui veulent combiner le digital et le physique.",
      visual: { header: "Retrait en boutique", items: ["📍 Le Barp — Dispo demain", "📍 Salles — Dispo vendredi", "📍 Livraison à domicile"] }
    }
  ];

  return (
    <div>
      <style>{`.fade-up{ opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1); }.fade-up.visible{ opacity: 1; transform: translateY(0); }.fd1{ transition-delay: .15s; }.fd2{ transition-delay: .3s; }.fd3{ transition-delay: .45s; }/* HERO */
        .hero-ecom{ padding: 80px 60px 90px; position: relative; overflow: hidden; background: linear-gradient(165deg, var(--cream) 0%, var(--orange-light) 40%, var(--cream) 100%); }.hero-ecom::before{ content: ''; position: absolute; top: -100px; right: -60px; width: 500px; height: 500px; background: radial-gradient(circle, rgba(232,131,42,.12) 0%, transparent 65%); border-radius: 50%; }.hero-ecom::after{ content: '🛍️'; position: absolute; top: 170px; right: 7%; font-size: 130px; opacity: .05; }.hero-ecom-inner{ max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.15fr .85fr; gap: 60px; align-items: center; position: relative; z-index: 2; }.hero-breadcrumb{ display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-light); margin-bottom: 24px; animation: fadeIn .6s ease both; }.hero-breadcrumb a{ color: var(--orange); text-decoration: none; font-weight: 500; }.hero-breadcrumb a:hover{ text-decoration: underline; }
        }
        }.hero-ecom h1{ font-family: 'Playfair Display', serif; font-size: 48px; line-height: 1.15; color: var(--blue-deep); margin-bottom: 24px; font-weight: 600; animation: fadeUp .8s .15s ease both; }.hero-ecom h1 .hl{ color: var(--orange); position: relative; }.hero-ecom h1 .hl::after{ content: ''; position: absolute; bottom: 2px; left: 0; right: 0; height: 12px; background: rgba(232,131,42,.15); z-index: -1; border-radius: 4px; }.hero-ecom-text > p{ font-size: 18px; line-height: 1.75; color: var(--text-light); max-width: 540px; margin-bottom: 32px; animation: fadeUp .8s .3s ease both; }.hero-ecom-badges{ display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 36px; animation: fadeUp .8s .45s ease both; }.badge-pill{ display: flex; align-items: center; gap: 8px; background: white; padding: 10px 18px; border-radius: 12px; box-shadow: 0 4px 14px rgba(0,0,0,.04); font-size: 14px; font-weight: 600; color: var(--blue-deep); }.badge-pill .bi{ width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 16px; }.bi-o{ background: var(--orange-light); }.bi-b{ background: var(--blue-light); }.bi-g{ background: #E8F5E9; }.hero-actions{ display: flex; gap: 14px; animation: fadeUp .8s .6s ease both; }.btn-p{ display: inline-flex; align-items: center; gap: 8px; background: var(--orange); color: white; padding: 16px 32px; border-radius: 50px; font-size: 16px; font-weight: 600; text-decoration: none; transition: all .3s; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; }.btn-p:hover{ background: #D4741F; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(232,131,42,.35); }.btn-o{ display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--blue); padding: 16px 32px; border-radius: 50px; font-size: 16px; font-weight: 600; text-decoration: none; transition: all .3s; border: 2px solid var(--blue-light); cursor: pointer; font-family: 'DM Sans', sans-serif; }.btn-o:hover{ border-color: var(--blue); background: var(--blue-light); }/* HERO VISUAL — mini shop mockup */
        .hero-shop{ animation: fadeUp 1s .5s ease both; }.shop-mockup{ background: white; border-radius: 24px; padding: 28px; box-shadow: 0 20px 60px rgba(27,79,138,.12); position: relative; }.shop-bar{ display: flex; align-items: center; gap: 8px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #eee; }.shop-dot{ width: 10px; height: 10px; border-radius: 50%; }.shop-dot.r{ background: #FF6B6B; }.shop-dot.y{ background: #FFC107; }.shop-dot.g{ background: #4CAF50; }.shop-url{ flex: 1; margin-left: 10px; background: #f5f5f5; border-radius: 7px; padding: 7px 12px; font-size: 12px; color: var(--text-light); }.shop-grid{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }.shop-product{ background: var(--cream); border-radius: 14px; padding: 14px; text-align: center; transition: all .3s; border: 2px solid transparent; }.shop-product:hover{ border-color: var(--orange); transform: translateY(-2px); }.shop-product-img{ width: 100%; height: 70px; border-radius: 10px; margin-bottom: 8px; display: flex; align-items: center; justify-content: center; font-size: 28px; }.sp-bg1{ background: linear-gradient(135deg, #E8F0FE, #C8DFFE); }.sp-bg2{ background: linear-gradient(135deg, #FFF3E8, #FFE0C0); }.sp-bg3{ background: linear-gradient(135deg, #E8F5E9, #C8E6C9); }.sp-bg4{ background: linear-gradient(135deg, #FFF8E1, #FFE082); }.shop-product-name{ font-size: 12px; font-weight: 600; color: var(--blue-deep); margin-bottom: 4px; }.shop-product-price{ font-size: 14px; font-weight: 700; color: var(--orange); }.shop-cart{ margin-top: 12px; background: var(--orange); color: white; text-align: center; padding: 12px; border-radius: 12px; font-size: 14px; font-weight: 700; }.shop-float{ position: absolute; background: white; border-radius: 14px; padding: 12px 16px; box-shadow: 0 8px 28px rgba(0,0,0,.08); display: flex; align-items: center; gap: 10px; animation: float 3s ease-in-out infinite; }
        }.shop-float.f1{ bottom: -16px; left: -28px; animation-delay: 0s; }.shop-float.f2{ top: 10px; right: -32px; animation-delay: 1.5s; }.shop-float-icon{ width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; }.shop-float strong{ font-size: 13px; display: block; color: var(--text); }.shop-float span{ font-size: 11px; color: var(--text-light); }/* SECTION LABEL / TITLES */
        .sl{ display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: var(--orange); margin-bottom: 16px; }.sl::before{ content: ''; width: 30px; height: 2px; background: var(--orange); display: block; }.st{ font-family: 'Playfair Display', serif; font-size: 42px; color: var(--blue-deep); margin-bottom: 20px; font-weight: 600; line-height: 1.2; }.ss{ font-size: 18px; color: var(--text-light); max-width: 600px; line-height: 1.7; margin-bottom: 60px; }/* QUI EST CONCERNÉ */
        .audience{ padding: 100px 60px; }.audience-inner{ max-width: 1200px; margin: 0 auto; }.audience-grid{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }.audience-card{ background: white; border-radius: 24px; padding: 36px 30px; transition: all .4s; border: 1px solid transparent; position: relative; overflow: hidden; cursor: default; }.audience-card::after{ content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 4px; background: var(--orange); transform: scaleX(0); transition: transform .4s; transform-origin: left; }.audience-card:hover::after{ transform: scaleX(1); }.audience-card:hover{ transform: translateY(-6px); box-shadow: 0 16px 50px rgba(0,0,0,.07); }.audience-icon{ width: 64px; height: 64px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 30px; margin-bottom: 20px; }.ai1{ background: linear-gradient(135deg, var(--orange-light), #FFE0C0); }.ai2{ background: linear-gradient(135deg, var(--blue-light), #C8DFFE); }.ai3{ background: linear-gradient(135deg, #E8F5E9, #C8E6C9); }.audience-card h3{ font-family: 'Playfair Display', serif; font-size: 20px; color: var(--blue-deep); margin-bottom: 10px; font-weight: 600; }.audience-card p{ font-size: 14.5px; color: var(--text-light); line-height: 1.65; margin-bottom: 16px; }.audience-example{ font-size: 13px; color: var(--orange); font-weight: 600; font-style: italic; }/* FONCTIONNALITÉS INTERACTIVES */
        .features{ padding: 100px 60px; background: var(--cream-dark); }.features-inner{ max-width: 1200px; margin: 0 auto; }.features-layout{ display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; align-items: start; }.features-tabs{ display: flex; flex-direction: column; gap: 8px; }.feature-tab{ display: flex; align-items: center; gap: 16px; padding: 20px 24px; border-radius: 16px; cursor: pointer; transition: all .3s; background: white; border: 2px solid transparent; text-align: left; font-family: 'DM Sans', sans-serif; }.feature-tab:hover{ border-color: rgba(232,131,42,.15); }.feature-tab.active{ border-color: var(--orange); box-shadow: 0 8px 28px rgba(232,131,42,.1); background: white; }.ft-icon{ width: 48px; height: 48px; border-radius: 14px; background: var(--orange-light); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; transition: all .3s; }.feature-tab.active .ft-icon{ background: var(--orange); }.ft-text h4{ font-size: 16px; font-weight: 700; color: var(--blue-deep); margin-bottom: 2px; }.ft-text span{ font-size: 13px; color: var(--text-light); }.features-preview{ background: white; border-radius: 24px; padding: 36px; box-shadow: 0 12px 40px rgba(0,0,0,.06); min-height: 380px; display: flex; flex-direction: column; }.fp-header{ display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }.fp-header-icon{ font-size: 28px; }.fp-header h3{ font-family: 'Playfair Display', serif; font-size: 24px; color: var(--blue-deep); }.fp-desc{ font-size: 15px; color: var(--text-light); line-height: 1.75; margin-bottom: 28px; }.fp-mockup{ flex: 1; background: var(--cream); border-radius: 16px; padding: 20px; }.fp-mockup-header{ font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: var(--orange); margin-bottom: 14px; }.fp-mockup-items{ display: flex; flex-direction: column; gap: 8px; }.fp-mockup-item{ display: flex; align-items: center; gap: 12px; background: white; padding: 12px 16px; border-radius: 10px; font-size: 14px; color: var(--text); transition: all .2s; }.fp-mockup-item:hover{ transform: translateX(4px); box-shadow: 0 4px 12px rgba(0,0,0,.04); }.fp-mockup-dot{ width: 8px; height: 8px; border-radius: 50%; background: var(--orange); flex-shrink: 0; }/* DIFFÉRENCES */
        .diff{ padding: 100px 60px; background: var(--blue-deep); position: relative; overflow: hidden; }.diff::before{ content: ''; position: absolute; top: 0; left: 0; right: 0; height: 100%; background: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none'/%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-opacity='.03' stroke-width='1'/%3E%3C/svg%3E"); opacity: .5; }.diff-inner{ max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }.diff .sl{ color: var(--orange-warm); }.diff .sl::before{ background: var(--orange-warm); }.diff .st{ color: white; }.diff .ss{ color: rgba(255,255,255,.6); }.diff-grid{ display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }.diff-card{ border-radius: 20px; padding: 32px; transition: all .4s; }.diff-card.them{ background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08); }.diff-card.me{ background: rgba(232,131,42,.08); border: 1px solid rgba(232,131,42,.2); }.diff-card:hover{ transform: translateY(-4px); }.diff-card.me:hover{ box-shadow: 0 12px 40px rgba(232,131,42,.15); }.diff-label{ display: inline-block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; padding: 5px 14px; border-radius: 50px; margin-bottom: 20px; }.diff-card.them .diff-label{ background: rgba(255,255,255,.08); color: rgba(255,255,255,.5); }.diff-card.me .diff-label{ background: var(--orange); color: white; }.diff-list{ display: flex; flex-direction: column; gap: 14px; }.diff-item{ display: flex; align-items: flex-start; gap: 12px; font-size: 15px; line-height: 1.6; }.diff-card.them .diff-item{ color: rgba(255,255,255,.45); }.diff-card.me .diff-item{ color: rgba(255,255,255,.85); }.diff-icon{ flex-shrink: 0; margin-top: 2px; font-size: 16px; }/* PROCESS */
        .process{ padding: 100px 60px; }.process-inner{ max-width: 1200px; margin: 0 auto; text-align: center; }.process .sl{ justify-content: center; }.process-steps{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 60px; position: relative; }.process-steps::before{ content: ''; position: absolute; top: 40px; left: 12%; right: 12%; height: 2px; background: linear-gradient(90deg, var(--orange-light), var(--blue-light), var(--orange-light)); }.pstep{ text-align: center; position: relative; z-index: 1; }.pstep-num{ width: 70px; height: 70px; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 18px; font-family: 'Caveat', cursive; font-size: 28px; font-weight: 700; color: var(--orange); box-shadow: 0 6px 24px rgba(0,0,0,.06); border: 2px solid var(--orange-light); transition: all .3s; }.pstep:hover .pstep-num{ background: var(--orange); color: white; border-color: var(--orange); transform: scale(1.08); }.pstep h4{ font-size: 16px; font-weight: 700; color: var(--blue-deep); margin-bottom: 6px; }.pstep p{ font-size: 13.5px; color: var(--text-light); line-height: 1.6; max-width: 210px; margin: 0 auto; }/* PRICING */
        .pricing{ padding: 100px 60px; background: var(--cream-dark); }.pricing-inner{ max-width: 1000px; margin: 0 auto; }.pricing-cards{ display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 0; }.price-card{ border-radius: 28px; padding: 44px 36px; position: relative; overflow: hidden; transition: all .4s; }.price-card.standard{ background: white; border: 2px solid #eee; }.price-card.standard:hover{ border-color: var(--blue-light); box-shadow: 0 12px 40px rgba(0,0,0,.06); transform: translateY(-4px); }.price-card.premium{ background: linear-gradient(145deg, var(--blue-deep), var(--blue)); color: white; }.price-card.premium::before{ content: ''; position: absolute; top: -40%; right: -20%; width: 300px; height: 300px; background: radial-gradient(circle, rgba(232,131,42,.2) 0%, transparent 60%); border-radius: 50%; }.price-card.premium:hover{ transform: translateY(-4px); box-shadow: 0 16px 50px rgba(15,52,96,.3); }.price-badge{ display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; padding: 5px 14px; border-radius: 50px; margin-bottom: 18px; position: relative; z-index: 1; }.price-card.standard .price-badge{ background: var(--blue-light); color: var(--blue); }.price-card.premium .price-badge{ background: var(--orange); color: white; }.price-card h3{ font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 6px; position: relative; z-index: 1; }.price-card.standard h3{ color: var(--blue-deep); }.price-card .price-sub{ font-size: 14px; margin-bottom: 24px; position: relative; z-index: 1; }.price-card.standard .price-sub{ color: var(--text-light); }.price-card.premium .price-sub{ color: rgba(255,255,255,.6); }.price-amount{ display: flex; align-items: baseline; gap: 4px; margin-bottom: 6px; position: relative; z-index: 1; }.price-from{ font-size: 14px; }.price-card.standard .price-from{ color: var(--text-light); }.price-card.premium .price-from{ color: rgba(255,255,255,.6); }.price-num{ font-family: 'Playfair Display', serif; font-size: 52px; font-weight: 700; line-height: 1; }.price-card.standard .price-num{ color: var(--blue-deep); }.price-card.premium .price-num{ color: white; }.price-cur{ font-size: 22px; }.price-card.standard .price-cur{ color: var(--text-light); }.price-card.premium .price-cur{ color: rgba(255,255,255,.7); }.price-note{ font-size: 13px; margin-bottom: 28px; position: relative; z-index: 1; }.price-card.standard .price-note{ color: var(--text-light); }.price-card.premium .price-note{ color: rgba(255,255,255,.5); }.price-features{ display: flex; flex-direction: column; gap: 12px; margin-bottom: 28px; position: relative; z-index: 1; }.price-feat{ display: flex; align-items: center; gap: 10px; font-size: 14px; }.price-card.standard .price-feat{ color: var(--text); }.price-card.premium .price-feat{ color: rgba(255,255,255,.8); }.price-feat .ck{ font-weight: 700; }.price-card.standard .price-feat .ck{ color: #2E7D32; }.price-card.premium .price-feat .ck{ color: var(--orange-warm); }.price-btn{ display: block; text-align: center; padding: 16px; border-radius: 50px; font-size: 16px; font-weight: 700; text-decoration: none; transition: all .3s; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; width: 100%; position: relative; z-index: 1; }.price-card.standard .price-btn{ background: var(--blue); color: white; }.price-card.standard .price-btn:hover{ background: var(--blue-deep); transform: translateY(-2px); box-shadow: 0 6px 20px rgba(27,79,138,.25); }.price-card.premium .price-btn{ background: var(--orange); color: white; }.price-card.premium .price-btn:hover{ background: #D4741F; transform: translateY(-2px); box-shadow: 0 8px 25px rgba(232,131,42,.4); }.price-guarantee{ display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 14px; font-size: 12px; position: relative; z-index: 1; }.price-card.standard .price-guarantee{ color: var(--text-light); }.price-card.premium .price-guarantee{ color: rgba(255,255,255,.45); }/* FAQ */
        .faq{ padding: 100px 60px; }.faq-inner{ max-width: 800px; margin: 0 auto; }.faq-list{ display: flex; flex-direction: column; gap: 12px; }.faq-item{ background: white; border-radius: 18px; overflow: hidden; border: 1px solid transparent; transition: all .3s; }.faq-item.open{ border-color: rgba(232,131,42,.2); box-shadow: 0 8px 28px rgba(0,0,0,.04); }.faq-q{ display: flex; align-items: center; justify-content: space-between; padding: 22px 28px; cursor: pointer; gap: 16px; font-size: 16px; font-weight: 600; color: var(--blue-deep); background: none; border: none; width: 100%; text-align: left; font-family: 'DM Sans', sans-serif; transition: color .3s; }.faq-q:hover{ color: var(--orange); }.faq-tog{ width: 32px; height: 32px; border-radius: 50%; background: var(--orange-light); display: flex; align-items: center; justify-content: center; font-size: 18px; color: var(--orange); flex-shrink: 0; transition: all .3s; }.faq-item.open .faq-tog{ background: var(--orange); color: white; transform: rotate(45deg); }.faq-a{ max-height: 0; overflow: hidden; transition: max-height .4s ease, padding .4s ease; padding: 0 28px; }.faq-item.open .faq-a{ max-height: 300px; padding: 0 28px 24px; }.faq-a p{ font-size: 15px; color: var(--text-light); line-height: 1.75; }/* CTA */
        .cta{ padding: 80px 60px 100px; text-align: center; }.cta-box{ max-width: 800px; margin: 0 auto; background: linear-gradient(135deg, var(--blue-deep), var(--blue)); border-radius: 32px; padding: 70px 60px; position: relative; overflow: hidden; }.cta-box::before{ content: ''; position: absolute; top: -50%; right: -20%; width: 400px; height: 400px; background: radial-gradient(circle, rgba(232,131,42,.2) 0%, transparent 60%); border-radius: 50%; }.cta-box h2{ font-family: 'Playfair Display', serif; font-size: 36px; color: white; margin-bottom: 16px; position: relative; z-index: 1; }.cta-box p{ color: rgba(255,255,255,.7); font-size: 17px; margin-bottom: 32px; position: relative; z-index: 1; line-height: 1.6; }.cta-box .btn-p{ position: relative; z-index: 1; font-size: 17px; padding: 18px 40px; }.cta-hw{ font-family: 'Caveat', cursive; color: var(--orange-warm); font-size: 22px; margin-top: 24px; position: relative; z-index: 1; }

        

        @media (max-width: 900px) {
          .hero-ecom{ padding: 60px 24px 60px; }.hero-ecom-inner{ grid-template-columns: 1fr; gap: 40px; }.hero-ecom h1{ font-size: 34px; }.hero-shop{ order: -1; }.audience-grid{ grid-template-columns: 1fr; }.features-layout{ grid-template-columns: 1fr; }.diff-grid{ grid-template-columns: 1fr; }.process-steps{ grid-template-columns: 1fr 1fr; }.process-steps::before{ display: none; }.pricing-cards{ grid-template-columns: 1fr; }.nav-links{ display: none; }.audience, .features, .diff, .process, .pricing, .faq{ padding: 60px 24px; }.st{ font-size: 32px; }.footer-top{ grid-template-columns: 1fr 1fr; }.cta-box{ padding: 40px 24px; }.cta-box h2{ font-size: 28px; }
        }
      
`}</style>

      {/* HERO */}
      <section className="hero-ecom">
        <div className="hero-ecom-inner">
          <div className="hero-ecom-text">
            <div className="hero-breadcrumb">
              <a href="#">Accueil</a><span>›</span><a href="#">Mes services</a><span>›</span><span>Site commercial</span>
            </div>
            <h1>Vendez vos produits<br />en ligne, <span className="hl">simplement</span>.</h1>
            <p>
              Vous êtes artisan, créateur ou commerçant local ? Je crée votre boutique en ligne
              sur-mesure pour que vous puissiez <strong>vendre vos produits 24h/24</strong>,
              toucher de nouveaux clients et développer votre chiffre d'affaires — sans vous compliquer la vie.
            </p>
            <div className="hero-ecom-badges">
              <div className="badge-pill"><div className="bi bi-o">🛒</div>Boutique clé en main</div>
              <div className="badge-pill"><div className="bi bi-b">🔒</div>Paiement sécurisé</div>
              <div className="badge-pill"><div className="bi bi-g">🎓</div>Formation incluse</div>
            </div>
            <div className="hero-actions">
              <button className="btn-p">Demander un devis gratuit →</button>
              <button className="btn-o">Voir les fonctionnalités ↓</button>
            </div>
          </div>

          <div className="hero-shop">
            <div className="shop-mockup">
              <div className="shop-bar">
                <div className="shop-dot r"></div><div className="shop-dot y"></div><div className="shop-dot g"></div>
                <div className="shop-url">votre-boutique.fr</div>
              </div>
              <div className="shop-grid">
                {[
                  { emoji: "🧴", bg: "sp-bg1", name: "Savon lavande", price: "8,50€" },
                  { emoji: "🕯️", bg: "sp-bg2", name: "Bougie artisanale", price: "12,00€" },
                  { emoji: "🧺", bg: "sp-bg3", name: "Coffret découverte", price: "24,00€" },
                  { emoji: "🌿", bg: "sp-bg4", name: "Huile essentielle", price: "15,00€" }
                ].map((p, i) => (
                  <div key={i} className="shop-product">
                    <div className={`shop-product-img ${p.bg}`}>{p.emoji}</div>
                    <div className="shop-product-name">{p.name}</div>
                    <div className="shop-product-price">{p.price}</div>
                  </div>
                ))}
              </div>
              <div className="shop-cart">🛒 Voir mon panier (2 articles)</div>
              <div className="shop-float f1">
                <div className="shop-float-icon" style={{ background: "var(--orange-light)" }}>📦</div>
                <div><strong>Nouvelle commande !</strong><span>Il y a 3 minutes</span></div>
              </div>
              <div className="shop-float f2">
                <div className="shop-float-icon" style={{ background: "#E8F5E9" }}>💳</div>
                <div><strong>Paiement sécurisé</strong><span>CB, PayPal, Virement</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* À QUI C'EST DESTINÉ */}
      <section className="audience" ref={r("audience")}>
        <div className="audience-inner">
          <div className={`fade-up ${v("audience") ? "visible" : ""}`}>
            <div className="sl">C'est pour vous si…</div>
            <div className="st">Vous créez, vous fabriquez,<br />vous vendez.</div>
            <div className="ss">Pas besoin d'être Amazon pour vendre en ligne. Votre boutique peut être simple, belle et efficace.</div>
          </div>
          <div className="audience-grid">
            {[
              { icon: "🎨", cls: "ai1", title: "Artisans & créateurs", desc: "Vous fabriquez des produits uniques — bijoux, savons, bougies, céramique, maroquinerie — et vous voulez les vendre au-delà de votre marché local.", ex: "Ex : savonnerie artisanale, créatrice de bijoux, potier…" },
              { icon: "🏪", cls: "ai2", title: "Commerçants locaux", desc: "Vous avez une boutique physique et vous souhaitez proposer vos produits en ligne avec du Click & Collect ou de la livraison.", ex: "Ex : épicerie fine, boutique de vêtements, fleuriste…" },
              { icon: "🌾", cls: "ai3", title: "Producteurs & terroir", desc: "Vous proposez des produits du terroir, des paniers fermiers, ou des spécialités locales que vos clients adorent.", ex: "Ex : vigneron, apiculteur, producteur de foie gras…" }
            ].map((c, i) => (
              <div key={i} className={`audience-card fade-up fd${i + 1} ${v("audience") ? "visible" : ""}`}>
                <div className={`audience-icon ${c.cls}`}>{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="audience-example">{c.ex}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FONCTIONNALITÉS */}
      <section className="features" ref={r("features")}>
        <div className="features-inner">
          <div className={`fade-up ${v("features") ? "visible" : ""}`}>
            <div className="sl">Fonctionnalités</div>
            <div className="st">Tout ce dont vous avez besoin<br />pour vendre en ligne.</div>
            <div className="ss">Une boutique pensée pour vous et vos clients. Simple à gérer, agréable à utiliser.</div>
          </div>
          <div className={`features-layout fade-up fd1 ${v("features") ? "visible" : ""}`}>
            <div className="features-tabs">
              {features.map((f, i) => (
                <button key={i} className={`feature-tab ${activeFeature === i ? "active" : ""}`} onClick={() => setActiveFeature(i)}>
                  <div className="ft-icon">{f.icon}</div>
                  <div className="ft-text">
                    <h4>{f.title}</h4>
                    <span>Cliquez pour en savoir plus</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="features-preview">
              <div className="fp-header">
                <div className="fp-header-icon">{features[activeFeature].icon}</div>
                <h3>{features[activeFeature].title}</h3>
              </div>
              <p className="fp-desc">{features[activeFeature].desc}</p>
              <div className="fp-mockup">
                <div className="fp-mockup-header">{features[activeFeature].visual.header}</div>
                <div className="fp-mockup-items">
                  {features[activeFeature].visual.items.map((item, i) => (
                    <div key={i} className="fp-mockup-item">
                      <div className="fp-mockup-dot"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI MOI vs GROSSE PLATEFORME */}
      <section className="diff" ref={r("diff")}>
        <div className="diff-inner">
          <div className={`fade-up ${v("diff") ? "visible" : ""}`}>
            <div className="sl">OLIXEL vs les plateformes</div>
            <div className="st">Pourquoi ne pas utiliser<br />Shopify ou Wix tout seul ?</div>
            <div className="ss">Ces outils sont pratiques, mais quand on n'est pas du métier, on perd du temps, de l'argent… et de la motivation.</div>
          </div>
          <div className="diff-grid">
            <div className={`diff-card them fade-up ${v("diff") ? "visible" : ""}`}>
              <div className="diff-label">Faire tout seul</div>
              <div className="diff-list">
                {[
                  "Des heures à comprendre l'outil",
                  "Design générique, comme tout le monde",
                  "SEO mal configuré = invisible sur Google",
                  "Pas de conseils personnalisés",
                  "Bloqué au moindre problème technique",
                  "Abonnement mensuel qui s'accumule"
                ].map((t, i) => (
                  <div key={i} className="diff-item"><span className="diff-icon">✕</span>{t}</div>
                ))}
              </div>
            </div>
            <div className={`diff-card me fade-up fd1 ${v("diff") ? "visible" : ""}`}>
              <div className="diff-label">Avec OLIXEL</div>
              <div className="diff-list">
                {[
                  "Je m'occupe de tout, vous vous concentrez sur votre métier",
                  "Design unique qui reflète votre identité",
                  "SEO optimisé dès le départ",
                  "Un vrai accompagnement humain à chaque étape",
                  "Support réactif quand vous en avez besoin",
                  "Un site à vous, sans abonnement mensuel piège"
                ].map((t, i) => (
                  <div key={i} className="diff-item"><span className="diff-icon">✓</span>{t}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="process" ref={r("process")}>
        <div className="process-inner">
          <div className={`fade-up ${v("process") ? "visible" : ""}`}>
            <div className="sl">Mon processus</div>
            <div className="st">De l'idée à la première vente.</div>
            <div className="ss" style={{ margin: "0 auto", maxWidth: 550 }}>Un processus clair et transparent. Vous savez toujours où on en est.</div>
          </div>
          <div className="process-steps">
            {[
              { n: "01", t: "Échange", d: "On discute de vos produits, vos clients et vos objectifs de vente." },
              { n: "02", t: "Maquette", d: "Je crée le design de votre boutique. Vous validez avant le développement." },
              { n: "03", t: "Construction", d: "Catalogue, paiement, livraison — je mets tout en place pour vous." },
              { n: "04", t: "Lancement !", d: "Votre boutique est en ligne. Je vous forme et reste disponible." }
            ].map((s, i) => (
              <div key={i} className={`pstep fade-up fd${Math.min(i, 3)} ${v("process") ? "visible" : ""}`}>
                <div className="pstep-num">{s.n}</div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section className="pricing" id="tarifs" ref={r("pricing")}>
        <div className="pricing-inner">
          <div className={`fade-up ${v("pricing") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Tarifs</div>
            <div className="st">Deux formules, un même soin.</div>
            <div className="ss" style={{ margin: "0 auto" }}>Chaque projet est unique. Ces tarifs sont des bases — on ajuste ensemble selon vos besoins.</div>
          </div>
          <div className={`pricing-cards fade-up fd1 ${v("pricing") ? "visible" : ""}`}>
            {/* STANDARD */}
            <div className="price-card standard">
              <div className="price-badge">Essentiel</div>
              <h3>Boutique Starter</h3>
              <div className="price-sub">Idéal pour démarrer la vente en ligne</div>
              <div className="price-amount"><span className="price-from">À partir de</span></div>
              <div className="price-amount"><span className="price-num">1 500</span><span className="price-cur">€</span></div>
              <div className="price-note">Paiement en plusieurs fois possible</div>
              <div className="price-features">
                {[
                  "Jusqu'à 30 produits",
                  "Design sur-mesure",
                  "Paiement CB & PayPal",
                  "Responsive mobile",
                  "SEO de base",
                  "Formation à la gestion",
                  "30 jours de support"
                ].map((f, i) => (
                  <div key={i} className="price-feat"><span className="ck">✓</span>{f}</div>
                ))}
              </div>
              <Link to="/contact" className="price-btn">Demander un devis →</Link>
              <div className="price-guarantee">🔒 Sans engagement — Devis gratuit</div>
            </div>
            {/* PREMIUM */}
            <div className="price-card premium">
              <div className="price-badge">Le plus demandé</div>
              <h3>Boutique Complète</h3>
              <div className="price-sub">Pour les commerces ambitieux</div>
              <div className="price-amount"><span className="price-from">À partir de</span></div>
              <div className="price-amount"><span className="price-num">2 500</span><span className="price-cur">€</span></div>
              <div className="price-note">Paiement en plusieurs fois possible</div>
              <div className="price-features">
                {[
                  "Produits illimités",
                  "Design premium sur-mesure",
                  "Tous moyens de paiement",
                  "Click & Collect intégré",
                  "Gestion des frais de livraison",
                  "SEO avancé & Google Analytics",
                  "Formation complète + 60 jours support"
                ].map((f, i) => (
                  <div key={i} className="price-feat"><span className="ck">✓</span>{f}</div>
                ))}
              </div>
              <Link to="/contact" className="price-btn">Demander un devis →</Link>
              <div className="price-guarantee">🔒 Sans engagement — Réponse sous 48h</div>
            </div>
          </div>
          <div className={`fade-up fd2 ${v("pricing") ? "visible" : ""}`} style={{ textAlign: "center", marginTop: 28 }}>
            <p style={{ fontSize: 15, color: "var(--text-light)", lineHeight: 1.7 }}>
              <strong style={{ color: "var(--blue-deep)" }}>Vous hésitez entre les deux ?</strong> Pas de stress, on en discute ensemble.
              <br />Je vous conseillerai la formule la plus adaptée à votre activité — sans vous pousser vers le plus cher.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq" ref={r("faq")}>
        <div className="faq-inner">
          <div className={`fade-up ${v("faq") ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="sl" style={{ justifyContent: "center" }}>Questions fréquentes</div>
            <div className="st">Vos questions sur<br />la vente en ligne.</div>
          </div>
          <div className={`faq-list fade-up fd1 ${v("faq") ? "visible" : ""}`}>
            {[
              { q: "Est-ce compliqué de gérer une boutique en ligne au quotidien ?", a: "Pas du tout ! L'interface d'administration est pensée pour être simple. Ajouter un produit, suivre une commande, modifier un prix — tout se fait en quelques clics. Et je vous forme à tout ça avant de vous laisser les clés." },
              { q: "Comment mes clients vont-ils payer ?", a: "Votre boutique acceptera les paiements par carte bancaire (Visa, Mastercard), PayPal et virement. Tout est sécurisé et conforme aux normes européennes. Vos clients paient en confiance, et vous recevez l'argent directement sur votre compte." },
              { q: "Puis-je proposer du Click & Collect ?", a: "Absolument, c'est même l'une des fonctionnalités les plus demandées ! Vos clients commandent en ligne et récupèrent en boutique. Parfait pour les commerçants locaux qui veulent combiner digital et physique." },
              { q: "Combien de produits puis-je mettre en vente ?", a: "La formule Starter permet jusqu'à 30 produits, ce qui est largement suffisant pour démarrer. La formule Complète n'a pas de limite. Si votre catalogue évolue, on peut toujours faire évoluer votre site avec vous." },
              { q: "Qui gère la livraison ?", a: "C'est vous qui gérez l'expédition de vos produits — je configure les options de livraison (tarifs, zones, transporteurs) selon vos besoins. Vous recevez une notification à chaque commande et vous expédiez à votre rythme." },
              { q: "Et si je veux ajouter des produits plus tard ?", a: "Vous êtes totalement autonome pour ajouter, modifier ou supprimer des produits. C'est l'un des points clés de la formation que je vous donne. Et si vous bloquez, je suis toujours disponible." }
            ].map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <div className="faq-tog">+</div>
                </button>
                <div className="faq-a"><p>{faq.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" ref={r("cta")}>
        <div className={`cta-box fade-up ${v("cta") ? "visible" : ""}`}>
          <h2>Prêt à ouvrir votre boutique en ligne ?</h2>
          <p>Discutons de vos produits et de vos envies. C'est gratuit, sans engagement,<br />et je vous dis honnêtement si un site e-commerce est la bonne solution pour vous.</p>
          <button className="btn-p">Prendre rendez-vous gratuitement →</button>
          <div className="cta-hw">Je ne vends que ce dont vous avez vraiment besoin.</div>
        </div>
      </section>

    </div>
  );
};

export default SiteCommercialPage;
