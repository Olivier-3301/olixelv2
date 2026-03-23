import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const FaqPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [activeCategory, setActiveCategory] = useState("general");
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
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

  const categories = [
    { id: "general", icon: "💬", label: "Général", count: 5 },
    { id: "site-vitrine", icon: "🎨", label: "Site vitrine", count: 5 },
    { id: "ecommerce", icon: "🛒", label: "Site commercial", count: 4 },
    { id: "visibilite", icon: "📍", label: "Visibilité locale", count: 5 },
    { id: "maintenance", icon: "🛡️", label: "Maintenance", count: 4 },
    { id: "tarifs", icon: "💰", label: "Tarifs & paiement", count: 4 }
  ];

  const allFaqs = {
    general: [
      {
        q: "Qui est derrière OLIXEL ?",
        a: "C'est moi, Olivier. Un seul interlocuteur du début à la fin — pas une agence, pas un collectif de freelances. Quand vous m'écrivez, c'est moi qui réponds. Quand on travaille ensemble, c'est moi qui crée votre site. J'ai 25 ans d'expérience en informatique dont plus de 20 ans en création web."
      },
      {
        q: "Quelle est votre zone d'intervention ?",
        a: "Je suis basé au Barp, dans le Val de l'Eyre, près de Bordeaux. Pour les rendez-vous en personne, je couvre principalement la Gironde. Mais la majorité de mon travail se fait très bien à distance (visio, téléphone, email), donc j'accompagne des clients partout en France."
      },
      {
        q: "En quoi êtes-vous différent d'une agence web ?",
        a: "Dans une agence, vous parlez à un commercial qui transmet à un chef de projet qui brief un développeur que vous ne verrez jamais. Chez OLIXEL, vous parlez directement à la personne qui va créer votre site. Résultat : moins d'intermédiaires, moins de malentendus, plus de réactivité — et souvent un meilleur prix, parce que vous ne payez pas la structure d'une agence."
      },
      {
        q: "Je n'y connais rien en informatique, c'est un problème ?",
        a: "Au contraire, c'est exactement pour ça que je suis là ! La grande majorité de mes clients ne sont pas du tout techniques — et c'est normal, c'est votre métier qui compte, pas le mien. Je vous explique tout simplement, sans jargon. Si vous ne comprenez pas quelque chose, c'est moi qui me suis mal exprimé, pas vous qui êtes \"nul\"."
      },
      {
        q: "Comment se passe le premier contact ?",
        a: "Vous m'envoyez un message via le formulaire de contact ou par email. Je vous réponds sous 48h maximum (souvent plus vite). On planifie ensuite un échange — appel, visio ou café si vous êtes dans le coin — pour discuter de votre projet. C'est gratuit, sans engagement, et ça prend 15-30 minutes. L'objectif : comprendre ce dont vous avez besoin et vous dire honnêtement comment je peux vous aider."
      }
    ],
    "site-vitrine": [
      {
        q: "Combien de temps faut-il pour créer un site vitrine ?",
        a: "En moyenne 2 à 4 semaines entre notre premier échange et la mise en ligne. Ce délai dépend de la complexité du projet et de votre réactivité pour les retours (textes, photos, validations). Je ne bâcle jamais — je préfère prendre un peu plus de temps et livrer quelque chose de vraiment bien."
      },
      {
        q: "Est-ce que je pourrai modifier mon site moi-même ?",
        a: "Oui ! C'est même l'un des points clés de ma démarche. Je vous forme à la prise en main de votre site : modifier un texte, changer une photo, mettre à jour vos horaires… tout ça en quelques clics, sans compétence technique. Et si vous bloquez un jour, vous m'appelez."
      },
      {
        q: "Avez-vous besoin de mes photos et textes ?",
        a: "Idéalement oui, parce que vous connaissez votre métier mieux que personne. Mais pas de panique si vous n'avez rien de prêt ! Je peux vous aider à rédiger vos textes et sélectionner des visuels professionnels. On en discute ensemble et on trouve la meilleure solution."
      },
      {
        q: "Mon site sera-t-il bien référencé sur Google ?",
        a: "Chaque site que je crée inclut une optimisation SEO de base : structure technique propre, balises correctement remplies, vitesse optimisée, responsive mobile. C'est la fondation. Pour aller plus loin (être en tête des résultats locaux), je propose un service de visibilité locale dédié."
      },
      {
        q: "Que se passe-t-il après la mise en ligne ?",
        a: "Vous bénéficiez de 30 jours de support inclus après la livraison. Pendant cette période, je corrige tout problème et je réponds à vos questions. Ensuite, vous pouvez continuer en toute autonomie ou souscrire un forfait de maintenance pour que je m'occupe de tout."
      }
    ],
    ecommerce: [
      {
        q: "Est-ce compliqué de gérer une boutique en ligne au quotidien ?",
        a: "Pas du tout ! L'interface d'administration est pensée pour être simple. Ajouter un produit, suivre une commande, modifier un prix — tout se fait en quelques clics. Je vous forme à tout ça avant de vous laisser les clés. Et si vous avez un doute, vous m'appelez."
      },
      {
        q: "Comment mes clients vont-ils payer ?",
        a: "Votre boutique acceptera les paiements par carte bancaire (Visa, Mastercard), PayPal et virement bancaire. Tout est sécurisé et conforme aux normes européennes (3D Secure, SSL). Vos clients paient en confiance, et vous recevez l'argent directement sur votre compte."
      },
      {
        q: "Puis-je proposer du Click & Collect ?",
        a: "Absolument, c'est même l'une des fonctionnalités les plus demandées par mes clients commerçants ! Vos clients commandent en ligne et récupèrent en boutique. C'est inclus dans la formule Boutique Complète, et en option sur la formule Starter."
      },
      {
        q: "Qui gère la livraison des produits ?",
        a: "C'est vous qui gérez l'expédition — je configure les options de livraison (tarifs, zones, transporteurs) selon vos besoins. Vous recevez une notification à chaque commande et vous expédiez à votre rythme. Si vous avez besoin d'intégrer un transporteur spécifique, on en discute."
      }
    ],
    visibilite: [
      {
        q: "Pouvez-vous me garantir la première place sur Google ?",
        a: "Non, et je suis transparent là-dessus : personne ne le peut honnêtement. Google utilise plus de 200 critères et lui seul décide du classement. Ce que je peux vous garantir, c'est un travail sérieux et méthodique qui va considérablement améliorer vos chances. Et je vous montre les chiffres chaque mois pour que vous puissiez juger par vous-même."
      },
      {
        q: "En combien de temps vais-je voir des résultats ?",
        a: "Les premiers signaux apparaissent généralement sous 3 à 4 mois : plus de vues sur votre fiche Google, premiers appels, amélioration du positionnement. Les résultats vraiment solides se construisent sur 4 à 6 mois. C'est du travail de fond, mais les effets sont durables. Pas un feu de paille."
      },
      {
        q: "Qu'est-ce que Google Business Profile ?",
        a: "C'est la fiche gratuite de Google qui permet à votre entreprise d'apparaître dans les recherches locales et sur Google Maps. Elle affiche vos horaires, adresse, photos, avis clients et permet aux prospects de vous appeler ou de trouver votre itinéraire. C'est souvent le tout premier contact entre un client et votre entreprise — d'où l'importance de l'optimiser."
      },
      {
        q: "Dois-je avoir un site web pour bénéficier de la visibilité locale ?",
        a: "Non, pas obligatoirement. Une fiche Google bien optimisée peut suffire pour commencer — c'est d'ailleurs l'objectif du Pack Démarrage. Un site web renforce ensuite considérablement votre crédibilité et votre référencement. Mais je ne vous forcerai jamais à en prendre un si ce n'est pas pertinent pour vous."
      },
      {
        q: "Pourquoi un engagement de 3 mois sur le Pack Visibilité ?",
        a: "Parce que le référencement local prend du temps. En dessous de 3 mois, il est difficile de mesurer les résultats et de juger si le travail porte ses fruits. Ce n'est pas pour vous piéger — c'est pour que notre collaboration ait vraiment le temps de donner des résultats. Après ces 3 mois, vous êtes libre d'arrêter à tout moment."
      }
    ],
    maintenance: [
      {
        q: "Mon site n'a pas été fait par vous, c'est un problème ?",
        a: "Pas du tout ! La majorité de mes clients en maintenance ont un site créé par quelqu'un d'autre. WordPress, Wix, ou un autre outil — je fais un diagnostic complet avant de commencer et je vous dis exactement ce que je peux faire. Et si je ne suis pas la bonne personne pour votre cas particulier, je vous le dirai honnêtement."
      },
      {
        q: "Est-ce que j'ai vraiment besoin de maintenance ?",
        a: "Ça dépend. Un site WordPress, oui : les mises à jour sont fréquentes et les failles de sécurité réelles. Un site très simple sur une plateforme tout-en-un, peut-être pas. C'est exactement pour ça que je propose un diagnostic gratuit : je vous dis la vérité sur votre situation, et vous décidez."
      },
      {
        q: "Que se passe-t-il si mon site plante ?",
        a: "Avec un forfait de maintenance, la surveillance est continue. Si votre site tombe, je suis alerté automatiquement et j'interviens dans les meilleurs délais. Sans forfait, vous pouvez toujours me contacter pour une intervention d'urgence — je fais de mon mieux pour être réactif, même en dehors des forfaits."
      },
      {
        q: "Et si mon site a besoin d'une refonte plutôt que de maintenance ?",
        a: "Si lors du diagnostic je me rends compte que la maintenance ne suffira pas — que votre site a besoin d'être refait — je vous le dis clairement. Je ne vous vendrai jamais de la maintenance sur un site qui n'en vaut plus la peine. On discute alors d'un nouveau projet de création, si ça vous intéresse."
      }
    ],
    tarifs: [
      {
        q: "Comment se passe le paiement ?",
        a: "Pour les créations de site : un acompte de 30% à la signature du devis, le solde à la livraison. Je propose aussi le paiement en 3 ou 4 fois sans frais pour les budgets plus serrés. Pour les forfaits mensuels : prélèvement ou virement chaque mois. Tout est clair dès le départ, pas de surprise."
      },
      {
        q: "Y a-t-il des coûts cachés ?",
        a: "Non, jamais. Mon devis détaille tout : la prestation, l'hébergement, le nom de domaine, la maintenance éventuelle. S'il y a un coût récurrent (hébergement par exemple, environ 100€/an), c'est indiqué dès le début. Je n'ai aucun intérêt à vous surprendre avec une facture — ma meilleure publicité, c'est vos recommandations."
      },
      {
        q: "Pourquoi vos prix sont-ils plus bas qu'une agence ?",
        a: "Parce que vous ne payez pas les locaux, les commerciaux, les chefs de projet et les 15 niveaux de validation d'une agence. Vous payez directement la personne qui fait le travail — moi. Moins d'intermédiaires = moins de coûts. Ça ne veut pas dire moins de qualité, au contraire : je mets autant de soin dans votre projet qu'une agence, mais sans les frais de structure."
      },
      {
        q: "Que se passe-t-il si je ne suis pas satisfait ?",
        a: "On en discute. Franchement, ça n'est encore jamais arrivé, parce que je valide chaque étape avec vous avant d'avancer. Si la maquette ne vous plaît pas, on la modifie. Si un texte ne vous convient pas, on le change. L'idée, c'est que vous soyez pleinement satisfait à la livraison — pas que je vous livre un truc et que je disparaisse."
      }
    ]
  };

  const filteredFaqs = searchQuery.trim()
    ? Object.entries(allFaqs).flatMap(([cat, faqs]) =>
        faqs.filter(f =>
          f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.a.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(f => ({ ...f, cat }))
      )
    : null;

  const currentFaqs = filteredFaqs || allFaqs[activeCategory] || [];

  return (
    <div>
      <style>{`.d1{transition-delay:.15s}.d2{transition-delay:.3s}
        }/* HERO */
.faq-hero{padding:80px 60px 60px;text-align:center;position:relative;overflow:hidden}.faq-hero::before{content:'';position:absolute;top:-150px;right:-100px;width:500px;height:500px;background:radial-gradient(circle,rgba(232,131,42,.08) 0%,transparent 70%);border-radius:50%}.faq-hero::after{content:'';position:absolute;bottom:-100px;left:-80px;width:400px;height:400px;background:radial-gradient(circle,rgba(27,79,138,.06) 0%,transparent 70%);border-radius:50%}.hero-inner{max-width:700px;margin:0 auto;position:relative;z-index:2}.hero-bc{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;color:var(--text-light);margin-bottom:24px;animation:fadeUp .6s ease both}.hero-bc a{color:var(--orange);text-decoration:none;font-weight:500}.hero-bc a:hover{text-decoration:underline}.faq-hero h1{font-family:'Playfair Display',serif;font-size:48px;line-height:1.15;color:var(--blue-deep);margin-bottom:20px;font-weight:600;animation:fadeUp .8s .1s ease both}.faq-hero h1 .hl{color:var(--orange);position:relative}.faq-hero h1 .hl::after{content:'';position:absolute;bottom:2px;left:0;right:0;height:12px;background:rgba(232,131,42,.15);z-index:-1;border-radius:4px}.faq-hero p{font-size:18px;line-height:1.75;color:var(--text-light);max-width:560px;margin:0 auto 32px;animation:fadeUp .8s .2s ease both}.hero-hw{font-family:'Caveat',cursive;font-size:22px;color:var(--orange);animation:fadeUp .8s .3s ease both}/* SEARCH */
        .search-wrap{max-width:560px;margin:32px auto 0;animation:fadeUp .8s .4s ease both}.search-box{display:flex;align-items:center;gap:12px;background:white;border:2px solid #eee;border-radius:16px;padding:14px 20px;transition:all .3s;box-shadow:0 4px 16px rgba(0,0,0,.04)}.search-box:focus-within{border-color:var(--orange);box-shadow:0 4px 20px rgba(232,131,42,.1)}.search-icon{font-size:20px;opacity:.4;flex-shrink:0}.search-input{flex:1;border:none;outline:none;font-size:16px;font-family:'DM Sans',sans-serif;color:var(--text);background:transparent}.search-input::placeholder{color:#bbb}.search-clear{background:none;border:none;font-size:18px;cursor:pointer;color:var(--text-light);padding:4px 8px;border-radius:8px;transition:all .2s}.search-clear:hover{background:var(--cream-dark);color:var(--text)}.search-count{text-align:center;margin-top:12px;font-size:14px;color:var(--text-light)}.search-count strong{color:var(--orange)}/* MAIN LAYOUT */
        .faq-layout{max-width:1200px;margin:0 auto;padding:48px 60px 100px;display:grid;grid-template-columns:260px 1fr;gap:40px;align-items:start}/* SIDEBAR */
        .sidebar{position:sticky;top:90px}.sidebar-title{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text-light);margin-bottom:14px}.sidebar-cats{display:flex;flex-direction:column;gap:6px}.cat-btn{display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:14px;cursor:pointer;transition:all .3s;background:transparent;border:2px solid transparent;text-align:left;font-family:'DM Sans',sans-serif;width:100%}.cat-btn:hover{background:white;border-color:#eee}.cat-btn.active{background:white;border-color:var(--orange);box-shadow:0 4px 16px rgba(232,131,42,.08)}.cat-icon{width:40px;height:40px;border-radius:12px;background:var(--orange-light);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;transition:all .3s}.cat-btn.active .cat-icon{background:var(--orange)}.cat-label{font-size:14px;font-weight:600;color:var(--blue-deep);flex:1}.cat-count{font-size:12px;color:var(--text-light);background:var(--cream-dark);padding:2px 8px;border-radius:50px}.cat-btn.active .cat-count{background:var(--orange-light);color:var(--orange)}/* SIDEBAR CONTACT */
        .sidebar-contact{margin-top:24px;background:linear-gradient(145deg,var(--blue-deep),var(--blue));border-radius:20px;padding:28px 24px;color:white;position:relative;overflow:hidden}.sidebar-contact::before{content:'';position:absolute;top:-30%;right:-20%;width:150px;height:150px;background:radial-gradient(circle,rgba(232,131,42,.2) 0%,transparent 60%);border-radius:50%}.sidebar-contact h4{font-size:16px;font-weight:700;margin-bottom:8px;position:relative;z-index:1}.sidebar-contact p{font-size:13px;color:rgba(255,255,255,.65);line-height:1.5;margin-bottom:16px;position:relative;z-index:1}.sidebar-btn{display:block;text-align:center;background:var(--orange);color:white;padding:12px;border-radius:50px;font-size:14px;font-weight:700;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .3s;width:100%;position:relative;z-index:1}.sidebar-btn:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 6px 20px rgba(232,131,42,.3)}/* FAQ LIST */
        .faq-main{}.faq-category-title{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--orange);margin-bottom:20px}.faq-category-title::after{content:'';flex:1;height:1px;background:var(--orange-light)}.faq-list{display:flex;flex-direction:column;gap:12px}.fi{background:white;border-radius:20px;overflow:hidden;border:1px solid transparent;transition:all .3s}.fi:hover{box-shadow:0 4px 16px rgba(0,0,0,.03)}.fi.open{border-color:rgba(232,131,42,.2);box-shadow:0 8px 28px rgba(0,0,0,.04)}.fq{display:flex;align-items:center;justify-content:space-between;padding:24px 28px;cursor:pointer;gap:16px;font-size:16px;font-weight:600;color:var(--blue-deep);background:none;border:none;width:100%;text-align:left;font-family:'DM Sans',sans-serif;transition:color .3s;line-height:1.4}.fq:hover{color:var(--orange)}.fq-toggle{width:36px;height:36px;border-radius:50%;background:var(--orange-light);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--orange);flex-shrink:0;transition:all .3s}.fi.open .fq-toggle{background:var(--orange);color:white;transform:rotate(45deg)}.fq-answer{max-height:0;overflow:hidden;transition:max-height .4s ease,padding .4s ease;padding:0 28px}.fi.open .fq-answer{max-height:400px;padding:0 28px 28px}.fq-answer p{font-size:15px;color:var(--text-light);line-height:1.8}.fq-answer-tag{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-size:12px;font-weight:600;padding:5px 12px;border-radius:8px;background:var(--cream-dark);color:var(--text-light)}/* SEARCH RESULT CATEGORY BADGE */
        .fq-cat-badge{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:3px 10px;border-radius:50px;background:var(--blue-light);color:var(--blue);margin-bottom:8px}/* NO RESULTS */
        .no-results{text-align:center;padding:60px 20px}.no-results-icon{font-size:56px;margin-bottom:16px;opacity:.5}.no-results h3{font-family:'Playfair Display',serif;font-size:24px;color:var(--blue-deep);margin-bottom:10px}.no-results p{font-size:16px;color:var(--text-light);line-height:1.6;margin-bottom:20px}.no-results-btn{display:inline-flex;align-items:center;gap:8px;background:var(--orange);color:white;padding:14px 28px;border-radius:50px;font-size:15px;font-weight:600;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .3s}.no-results-btn:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 6px 20px rgba(232,131,42,.3)}/* STILL QUESTIONS */
        .still{padding:80px 60px;background:var(--cream-dark)}.still-inner{max-width:800px;margin:0 auto;text-align:center}.still h2{font-family:'Playfair Display',serif;font-size:36px;color:var(--blue-deep);margin-bottom:16px}.still p{font-size:17px;color:var(--text-light);line-height:1.7;margin-bottom:32px}.still-actions{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}.bp{display:inline-flex;align-items:center;gap:8px;background:var(--orange);color:white;padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:none;cursor:pointer;font-family:'DM Sans',sans-serif}.bp:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,131,42,.35)}.bo{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--blue);padding:16px 32px;border-radius:50px;font-size:16px;font-weight:600;text-decoration:none;transition:all .3s;border:2px solid var(--blue-light);cursor:pointer;font-family:'DM Sans',sans-serif}.bo:hover{border-color:var(--blue);background:var(--blue-light)}.still-hw{font-family:'Caveat',cursive;font-size:22px;color:var(--orange);margin-top:24px}

        

        @media(max-width:900px){
.faq-hero{padding:60px 24px 40px}.faq-hero h1{font-size:34px}.faq-layout{grid-template-columns:1fr;padding:24px 24px 60px}.sidebar{position:static}.sidebar-cats{flex-direction:row;flex-wrap:wrap;gap:8px}.cat-btn{padding:10px 14px;flex:0 0 auto}.cat-label{font-size:13px}.cat-count{display:none}.cat-icon{width:32px;height:32px;font-size:14px}.sidebar-contact{display:none}.nav-links{display:none}.still{padding:60px 24px}
          }
      
`}</style>

      {/* HERO */}
      <section className="faq-hero">
        <div className="hero-inner">
          <div className="hero-bc">
            <a href="#">Accueil</a><span>›</span><span>FAQ</span>
          </div>
          <h1>Toutes vos <span className="hl">questions</span>,<br />mes réponses honnêtes.</h1>
          <p>
            Pas de réponses toutes faites ni de langue de bois.
            Je réponds comme je vous parlerais en face — simplement.
          </p>
          <div className="hero-hw">Et si votre question n'est pas ici, écrivez-moi !</div>

          <div className="search-wrap">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Rechercher une question…"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setOpenFaq(null); }}
              />
              {searchQuery && (
                <button className="search-clear" onClick={() => { setSearchQuery(""); setOpenFaq(null); }}>✕</button>
              )}
            </div>
            {searchQuery.trim() && (
              <div className="search-count">
                <strong>{filteredFaqs.length}</strong> résultat{filteredFaqs.length !== 1 ? "s" : ""} pour "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <div className="faq-layout" ref={r("faq")}>
        {/* SIDEBAR */}
        <aside className={`sidebar fu ${vi("faq") ? "vis" : ""}`}>
          <div className="sidebar-title">Catégories</div>
          <div className="sidebar-cats">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`cat-btn ${activeCategory === cat.id && !searchQuery ? "active" : ""}`}
                onClick={() => { setActiveCategory(cat.id); setSearchQuery(""); setOpenFaq(null); }}
              >
                <div className="cat-icon">{cat.icon}</div>
                <span className="cat-label">{cat.label}</span>
                <span className="cat-count">{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="sidebar-contact">
            <h4>Pas trouvé votre réponse ?</h4>
            <p>Écrivez-moi directement, je vous réponds personnellement sous 48h.</p>
            <Link to="/contact" className="sidebar-btn">Me contacter →</Link>
          </div>
        </aside>

        {/* FAQ LIST */}
        <div className={`faq-main fu d1 ${vi("faq") ? "vis" : ""}`}>
          {!searchQuery && (
            <div className="faq-category-title">
              {categories.find(c => c.id === activeCategory)?.icon}{" "}
              {categories.find(c => c.id === activeCategory)?.label}
            </div>
          )}

          {currentFaqs.length > 0 ? (
            <div className="faq-list">
              {currentFaqs.map((faq, i) => (
                <div key={`${searchQuery ? faq.cat : activeCategory}-${i}`} className={`fi ${openFaq === i ? "open" : ""}`}>
                  <button className="fq" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <div>
                      {searchQuery && faq.cat && (
                        <div className="fq-cat-badge">
                          {categories.find(c => c.id === faq.cat)?.icon} {categories.find(c => c.id === faq.cat)?.label}
                        </div>
                      )}
                      {faq.q}
                    </div>
                    <div className="fq-toggle">+</div>
                  </button>
                  <div className="fq-answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🤔</div>
              <h3>Aucun résultat pour "{searchQuery}"</h3>
              <p>Pas de panique ! Posez-moi directement votre question,<br />je vous réponds personnellement.</p>
              <button className="no-results-btn" onClick={() => setSearchQuery("")}>
                Me poser votre question →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* STILL QUESTIONS */}
      <section className="still" ref={r("still")}>
        <div className={`still-inner fu ${vi("still") ? "vis" : ""}`}>
          <h2>Votre question n'est pas ici ?</h2>
          <p>
            Chaque projet est unique, et vous avez peut-être une question
            très spécifique. Écrivez-moi — il n'y a pas de question bête,
            et je prends le temps de répondre à chacune.
          </p>
          <div className="still-actions">
            <Link to="/contact" className="bp">M'envoyer un message →</Link>
            <Link to="/creation-site-vitrine" className="bo">Voir mes services</Link>
          </div>
          <div className="still-hw">Réponse sous 48h, c'est promis.</div>
        </div>
      </section>

    </div>
  );
};

export default FaqPage;
