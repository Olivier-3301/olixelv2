import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// ============================================================
// 🔑 CONFIGURATION — Remplace cette clé par ta clé Web3Forms
// Inscris-toi gratuitement sur https://web3forms.com pour obtenir ta clé
// ============================================================
const WEB3FORMS_ACCESS_KEY = "c521abe3-8687-44ad-af9d-dbdbf3661478";

const ContactPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", source: "" });
  const [focusedField, setFocusedField] = useState(null);
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [honeypot, setHoneypot] = useState(""); // Anti-spam honeypot
  const lastSubmitTime = useRef(0);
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

  const rf = (n) => (el) => { if (el) { el.dataset.section = n; sectionRefs.current[n] = el; } };
  const vi = (n) => visibleSections[n];

  // --- Sanitize input: strip HTML tags ---
  const sanitize = (str) => str.replace(/<[^>]*>/g, "").trim();

  // --- Validate form ---
  const validate = () => {
    const newErrors = {};
    const cleanName = sanitize(formData.name);
    const cleanEmail = sanitize(formData.email);
    const cleanMessage = sanitize(formData.message);

    if (!cleanName || cleanName.length < 2) {
      newErrors.name = "Merci d'indiquer votre nom.";
    } else if (cleanName.length > 100) {
      newErrors.name = "Nom trop long (100 caractères max).";
    }

    if (!cleanEmail) {
      newErrors.email = "Merci d'indiquer votre email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      newErrors.email = "L'adresse email ne semble pas valide.";
    }

    if (!cleanMessage || cleanMessage.length < 10) {
      newErrors.message = "Votre message est un peu court — dites-m'en un peu plus !";
    } else if (cleanMessage.length > 5000) {
      newErrors.message = "Message trop long (5000 caractères max).";
    }

    // Phone validation (optional but if filled, must be reasonable)
    if (formData.phone && !/^[\d\s\-\+\.\(\)]{6,20}$/.test(formData.phone.trim())) {
      newErrors.phone = "Le numéro ne semble pas valide.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Submit form ---
  const handleSubmit = async () => {
    // Honeypot check — if filled, it's a bot
    if (honeypot) {
      setFormStatus("sent"); // Fake success for bots
      return;
    }

    // Rate limiting — 30 second cooldown
    const now = Date.now();
    if (now - lastSubmitTime.current < 30000) {
      setErrors({ submit: "Merci de patienter quelques secondes avant de renvoyer un message." });
      return;
    }

    if (!validate()) return;

    setFormStatus("sending");
    setErrors({});
    lastSubmitTime.current = now;

    try {
      const projectLabel = selectedProject
        ? projectTypes.find(p => p.id === selectedProject)?.label || ""
        : "Non spécifié";

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nouveau message OLIXEL — ${projectLabel}`,
          from_name: sanitize(formData.name),
          replyto: sanitize(formData.email),
          name: sanitize(formData.name),
          email: sanitize(formData.email),
          phone: sanitize(formData.phone) || "Non renseigné",
          project_type: projectLabel,
          message: sanitize(formData.message),
          source: formData.source || "Non renseigné",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus("sent");
        setFormData({ name: "", email: "", phone: "", message: "", source: "" });
        setSelectedProject(null);
      } else {
        setFormStatus("error");
        setErrors({ submit: result.message || "Une erreur est survenue. Essayez de m'envoyer un email directement à contact@olixel.fr" });
      }
    } catch (err) {
      setFormStatus("error");
      setErrors({ submit: "Erreur de connexion. Vérifiez votre connexion internet ou envoyez un email à contact@olixel.fr" });
    }
  };

  const projectTypes = [
    { id: "vitrine", icon: "🎨", label: "Site vitrine" },
    { id: "ecommerce", icon: "🛒", label: "Site commercial" },
    { id: "visibilite", icon: "📍", label: "Visibilité locale" },
    { id: "maintenance", icon: "🛡️", label: "Maintenance" },
    { id: "autre", icon: "💬", label: "Autre / Je ne sais pas" }
  ];

  return (
    <div>
      <style>{`@keyframes pulse-btn{0%,100%{opacity:1}50%{opacity:.7}}


        }
        }/* HERO CONTACT */
.contact-hero{padding:80px 60px 60px;position:relative;overflow:hidden}.contact-hero::before{content:'';position:absolute;top:-150px;right:-100px;width:500px;height:500px;background:radial-gradient(circle,rgba(232,131,42,.08) 0%,transparent 70%);border-radius:50%}.contact-hero::after{content:'';position:absolute;bottom:-100px;left:-80px;width:400px;height:400px;background:radial-gradient(circle,rgba(27,79,138,.06) 0%,transparent 70%);border-radius:50%}.hero-inner{max-width:800px;margin:0 auto;text-align:center;position:relative;z-index:2}.hero-bc{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;color:var(--text-light);margin-bottom:24px;animation:fadeIn .6s ease both}.hero-bc a{color:var(--orange);text-decoration:none;font-weight:500}.hero-bc a:hover{text-decoration:underline}.contact-hero h1{font-family:'Playfair Display',serif;font-size:48px;line-height:1.15;color:var(--blue-deep);margin-bottom:20px;font-weight:600;animation:fadeUp .8s .15s ease both}.contact-hero h1 .hl{color:var(--orange);position:relative}.contact-hero h1 .hl::after{content:'';position:absolute;bottom:2px;left:0;right:0;height:12px;background:rgba(232,131,42,.15);z-index:-1;border-radius:4px}.contact-hero>div>p{font-size:18px;line-height:1.75;color:var(--text-light);max-width:580px;margin:0 auto 12px;animation:fadeUp .8s .3s ease both}.hero-hw{font-family:'Caveat',cursive;font-size:22px;color:var(--orange);animation:fadeUp .8s .45s ease both}/* MAIN LAYOUT */
        .contact-layout{max-width:1200px;margin:0 auto;padding:40px 60px 100px;display:grid;grid-template-columns:1fr .85fr;gap:60px;align-items:start}/* FORM SIDE */
        .form-card{background:white;border-radius:28px;padding:44px;box-shadow:0 12px 50px rgba(0,0,0,.06);position:relative}.form-card::before{content:'';position:absolute;top:0;left:40px;right:40px;height:4px;background:linear-gradient(90deg,var(--orange),var(--blue));border-radius:0 0 4px 4px}.form-title{font-family:'Playfair Display',serif;font-size:26px;color:var(--blue-deep);margin-bottom:8px;font-weight:600}.form-sub{font-size:15px;color:var(--text-light);margin-bottom:32px;line-height:1.6}/* PROJECT SELECTOR */
        .project-label{font-size:14px;font-weight:600;color:var(--blue-deep);margin-bottom:12px;display:block}.project-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:28px}.project-btn{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 10px;border-radius:14px;border:2px solid #eee;background:white;cursor:pointer;transition:all .3s;font-family:'DM Sans',sans-serif}.project-btn:hover{border-color:var(--orange-light);background:var(--orange-light)}.project-btn.active{border-color:var(--orange);background:var(--orange-light);box-shadow:0 4px 16px rgba(232,131,42,.12)}.project-btn .pb-icon{font-size:22px;line-height:1}.project-btn .pb-label{font-size:12px;font-weight:600;color:var(--text-light);text-align:center;line-height:1.3}.project-btn.active .pb-label{color:var(--orange)}/* FIELDS */
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}.form-group{margin-bottom:20px;position:relative}.form-group label{display:block;font-size:13px;font-weight:600;color:var(--blue-deep);margin-bottom:8px}.form-group label .opt{font-weight:400;color:var(--text-light);font-size:12px}.form-input{width:100%;padding:14px 18px;border:2px solid #eee;border-radius:14px;font-size:15px;font-family:'DM Sans',sans-serif;color:var(--text);transition:all .3s;background:white;outline:none;resize:vertical}.form-input:focus{border-color:var(--orange);box-shadow:0 0 0 4px rgba(232,131,42,.1)}.form-input::placeholder{color:#bbb}.form-input.textarea{min-height:120px}/* SOURCE SELECT */
        .source-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px}.source-chip{padding:8px 16px;border-radius:50px;border:2px solid #eee;background:white;font-size:13px;font-weight:500;color:var(--text-light);cursor:pointer;transition:all .3s;font-family:'DM Sans',sans-serif}.source-chip:hover{border-color:var(--blue-light);background:var(--blue-light)}.source-chip.active{border-color:var(--blue);background:var(--blue-light);color:var(--blue)}/* SUBMIT */
        .form-submit{width:100%;padding:18px;border-radius:50px;background:var(--orange);color:white;font-size:17px;font-weight:700;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .3s;display:flex;align-items:center;justify-content:center;gap:8px}.form-submit:hover{background:#D4741F;transform:translateY(-2px);box-shadow:0 8px 28px rgba(232,131,42,.35)}.form-submit:active{transform:translateY(0)}.form-submit:disabled{background:#ccc;cursor:not-allowed;transform:none;box-shadow:none}.form-submit.sending{background:var(--blue);animation:pulse-btn 1.5s ease-in-out infinite}
        .form-note{text-align:center;font-size:13px;color:var(--text-light);margin-top:14px;line-height:1.5}.form-error{font-size:12px;color:#D32F2F;margin-top:6px;display:flex;align-items:center;gap:4px}.form-error::before{content:'⚠';font-size:11px}.form-input.has-error{border-color:#D32F2F}.form-input.has-error:focus{box-shadow:0 0 0 4px rgba(211,47,47,.1)}.form-global-error{background:#FFEBEE;color:#C62828;padding:14px 20px;border-radius:14px;font-size:14px;margin-bottom:20px;text-align:center;line-height:1.5;border:1px solid #FFCDD2}.honeypot-field{position:absolute;left:-9999px;top:-9999px;opacity:0;height:0;width:0;overflow:hidden;pointer-events:none;tab-index:-1}/* SUCCESS STATE */
        .success-state{text-align:center;padding:60px 20px}.success-icon{font-size:64px;margin-bottom:20px;animation:popIn .5s ease both}
        }.success-state h3{font-family:'Playfair Display',serif;font-size:28px;color:var(--blue-deep);margin-bottom:12px}.success-state p{font-size:16px;color:var(--text-light);line-height:1.7;margin-bottom:8px}.success-hw{font-family:'Caveat',cursive;font-size:24px;color:var(--orange);margin-top:20px}/* RIGHT SIDE — info */
        .info-side{display:flex;flex-direction:column;gap:20px}/* PORTRAIT CARD */
        .portrait-card{background:white;border-radius:24px;padding:32px;box-shadow:0 8px 30px rgba(0,0,0,.05);text-align:center}.portrait-avatar{width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,var(--blue-light),var(--cream-dark));margin:0 auto 16px;display:flex;align-items:center;justify-content:center;position:relative}.portrait-avatar-inner{width:88px;height:88px;border-radius:50%;background:var(--blue-light);display:flex;align-items:center;justify-content:center;font-size:36px}.portrait-status{position:absolute;bottom:4px;right:4px;width:18px;height:18px;border-radius:50%;background:#4CAF50;border:3px solid white}.portrait-card h3{font-size:18px;font-weight:700;color:var(--blue-deep);margin-bottom:2px}.portrait-card .role{font-size:14px;color:var(--text-light);margin-bottom:16px}.portrait-quote{font-size:14px;color:var(--text-light);font-style:italic;line-height:1.6;padding:16px;background:var(--cream);border-radius:14px;position:relative}.portrait-quote::before{content:'"';font-family:'Playfair Display',serif;font-size:32px;color:var(--orange);opacity:.4;position:absolute;top:8px;left:12px}/* INFO CARDS */
        .info-card{background:white;border-radius:20px;padding:24px 28px;display:flex;align-items:flex-start;gap:16px;box-shadow:0 4px 16px rgba(0,0,0,.03);transition:all .3s;border:1px solid transparent}.info-card:hover{border-color:rgba(232,131,42,.15);transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.05)}.info-icon{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0}.ii-o{background:var(--orange-light)}.ii-b{background:var(--blue-light)}.ii-g{background:#E8F5E9}.ii-p{background:#F3E5F5}.info-card h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:4px}.info-card p{font-size:14px;color:var(--text-light);line-height:1.5}.info-card a{color:var(--orange);text-decoration:none;font-weight:600;font-size:14px}.info-card a:hover{text-decoration:underline}/* PROCESS MINI */
        .process-mini{background:var(--cream-dark);border-radius:20px;padding:28px}.process-mini h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:18px;display:flex;align-items:center;gap:8px}.pm-steps{display:flex;flex-direction:column;gap:14px}.pm-step{display:flex;align-items:flex-start;gap:12px}.pm-num{width:28px;height:28px;border-radius:50%;background:white;display:flex;align-items:center;justify-content:center;font-family:'Caveat',cursive;font-size:16px;font-weight:700;color:var(--orange);flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,.06)}.pm-text{font-size:13.5px;color:var(--text-light);line-height:1.5;padding-top:4px}.pm-text strong{color:var(--text)}/* REASSURANCE BAR */
        .reassurance{padding:60px;background:var(--cream-dark)}.reassurance-inner{max-width:1200px;margin:0 auto}.reassurance-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.reas-item{text-align:center;padding:28px 20px}.reas-icon{font-size:32px;margin-bottom:12px}.reas-item h4{font-size:15px;font-weight:700;color:var(--blue-deep);margin-bottom:6px}.reas-item p{font-size:13.5px;color:var(--text-light);line-height:1.5}

        

        @media(max-width:900px){
.contact-hero{padding:60px 24px 40px}.contact-hero h1{font-size:34px}.contact-layout{grid-template-columns:1fr;padding:24px 24px 60px;gap:40px}.form-row{grid-template-columns:1fr}.project-grid{grid-template-columns:repeat(2,1fr)}.nav-links{display:none}.reassurance-grid{grid-template-columns:1fr 1fr;gap:16px}.form-card{padding:28px 24px}
        }
      
}`}</style>

      {/* HERO */}
      <section className="contact-hero">
        <div className="hero-inner">
          <div className="hero-bc">
            <a href="#">Accueil</a><span>›</span><span>Contact</span>
          </div>
          <h1>Parlons de <span className="hl">votre projet</span>.</h1>
          <p>
            Pas de formulaire froid ni de réponse automatique.
            C'est bien moi qui lis votre message et qui vous répond — personnellement.
          </p>
          <div className="hero-hw">Réponse sous 48h, c'est promis ☕</div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <div className="contact-layout" ref={rf("layout")}>

        {/* FORM */}
        <div className={`form-card fu ${vi("layout") ? "vis" : ""}`}>
          {formStatus !== "sent" ? (
            <>
              <div className="form-title">Envoyez-moi un message</div>
              <div className="form-sub">Décrivez-moi votre projet ou posez-moi vos questions. Il n'y a pas de question bête, je suis là pour ça.</div>

              {/* Global error */}
              {errors.submit && <div className="form-global-error">{errors.submit}</div>}

              {/* Honeypot — invisible to humans, bots fill it */}
              <div className="honeypot-field" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <label className="project-label">Quel type de projet ? <span style={{ fontWeight: 400, color: "var(--text-light)", fontSize: 12 }}>(cliquez pour choisir)</span></label>
              <div className="project-grid">
                {projectTypes.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`project-btn ${selectedProject === p.id ? "active" : ""}`}
                    onClick={() => setSelectedProject(selectedProject === p.id ? null : p.id)}
                  >
                    <span className="pb-icon">{p.icon}</span>
                    <span className="pb-label">{p.label}</span>
                  </button>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Votre nom *</label>
                  <input
                    className={`form-input ${errors.name ? "has-error" : ""}`}
                    type="text"
                    placeholder="Jean Dupont"
                    value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }); if (errors.name) setErrors(prev => ({...prev, name: ""})); }}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    maxLength={100}
                    autoComplete="name"
                  />
                  {errors.name && <div className="form-error">{errors.name}</div>}
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Votre e-mail *</label>
                  <input
                    className={`form-input ${errors.email ? "has-error" : ""}`}
                    type="email"
                    placeholder="jean@exemple.fr"
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); if (errors.email) setErrors(prev => ({...prev, email: ""})); }}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    maxLength={150}
                    autoComplete="email"
                  />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>
              </div>

              <div className="form-group">
                <label>Votre téléphone <span className="opt">(facultatif)</span></label>
                <input
                  className={`form-input ${errors.phone ? "has-error" : ""}`}
                  type="tel"
                  placeholder="06 12 34 56 78"
                  value={formData.phone}
                  onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); if (errors.phone) setErrors(prev => ({...prev, phone: ""})); }}
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                  maxLength={20}
                  autoComplete="tel"
                />
                {errors.phone && <div className="form-error">{errors.phone}</div>}
              </div>

              <div className="form-group">
                <label>Votre message *</label>
                <textarea
                  className={`form-input textarea ${errors.message ? "has-error" : ""}`}
                  placeholder="Décrivez votre projet, vos besoins, vos questions... Soyez aussi précis que vous le souhaitez, ça m'aide à mieux vous répondre."
                  value={formData.message}
                  onChange={(e) => { setFormData({ ...formData, message: e.target.value }); if (errors.message) setErrors(prev => ({...prev, message: ""})); }}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  maxLength={5000}
                />
                {errors.message && <div className="form-error">{errors.message}</div>}
                <div style={{ textAlign: "right", fontSize: 11, color: "var(--text-light)", marginTop: 4, opacity: 0.5 }}>
                  {formData.message.length}/5000
                </div>
              </div>

              <label className="project-label">Comment m'avez-vous trouvé ? <span style={{ fontWeight: 400, color: "var(--text-light)", fontSize: 12 }}>(facultatif)</span></label>
              <div className="source-row">
                {["Recherche Google", "Bouche-à-oreille", "Réseaux sociaux", "Annuaire", "Autre"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`source-chip ${formData.source === s ? "active" : ""}`}
                    onClick={() => setFormData({ ...formData, source: formData.source === s ? "" : s })}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <button
                className={`form-submit ${formStatus === "sending" ? "sending" : ""}`}
                onClick={handleSubmit}
                disabled={formStatus === "sending"}
              >
                {formStatus === "sending" ? "Envoi en cours…" : "Envoyer mon message →"}
              </button>
              <div className="form-note">
                🔒 Vos données ne sont jamais partagées. Je les utilise uniquement pour vous répondre.
              </div>
            </>
          ) : (
            <div className="success-state">
              <div className="success-icon">✉️</div>
              <h3>Message bien reçu !</h3>
              <p>Merci pour votre message. Je le lis personnellement et je vous réponds sous 48h maximum (jours ouvrés).</p>
              <p>En attendant, n'hésitez pas à jeter un œil à <Link to="/creation-site-vitrine" style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 600 }}>mes services</Link> ou à <Link to="/qui-suis-je" style={{ color: "var(--orange)", textDecoration: "none", fontWeight: 600 }}>qui je suis</Link>.</p>
              <div className="success-hw">À très vite ! ☕</div>
            </div>
          )}
        </div>

        {/* INFO SIDE */}
        <div className={`info-side fu d1 ${vi("layout") ? "vis" : ""}`}>

          {/* Portrait */}
          <div className="portrait-card">
            <div className="portrait-avatar">
              <div className="portrait-avatar-inner">👋</div>
              <div className="portrait-status"></div>
            </div>
            <h3>OLIXEL</h3>
            <div className="role">Créateur web · Le Barp, Val de l'Eyre</div>
            <div className="portrait-quote">
              &nbsp;&nbsp;&nbsp;Chaque message est lu et traité par moi, personnellement. Pas de chatbot, pas d'assistant, pas de ticket. Juste moi.
            </div>
          </div>

          {/* Info cards */}
          <div className="info-card">
            <div className="info-icon ii-o">📧</div>
            <div>
              <h4>E-mail</h4>
              <a href="mailto:contact@olixel.fr">contact@olixel.fr</a>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon ii-b">📍</div>
            <div>
              <h4>Zone d'intervention</h4>
              <p>Le Barp & Val de l'Eyre en priorité. Toute la France en visio et téléphone.</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon ii-g">⏱️</div>
            <div>
              <h4>Délai de réponse</h4>
              <p><strong>48h maximum</strong> (jours ouvrés). Souvent beaucoup plus rapide.</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon ii-p">☕</div>
            <div>
              <h4>Premier échange gratuit</h4>
              <p>On discute de votre projet quelques minutes, sans engagement. C'est offert.</p>
            </div>
          </div>

          {/* Process mini */}
          <div className="process-mini">
            <h4>📋 Et ensuite, ça se passe comment ?</h4>
            <div className="pm-steps">
              <div className="pm-step">
                <div className="pm-num">1</div>
                <div className="pm-text"><strong>Je lis votre message</strong> et je prends le temps de comprendre votre besoin.</div>
              </div>
              <div className="pm-step">
                <div className="pm-num">2</div>
                <div className="pm-text"><strong>Je vous réponds sous 48h</strong> avec mes premières idées ou questions.</div>
              </div>
              <div className="pm-step">
                <div className="pm-num">3</div>
                <div className="pm-text"><strong>On planifie un échange</strong> (appel, visio ou café) pour en discuter de vive voix.</div>
              </div>
              <div className="pm-step">
                <div className="pm-num">4</div>
                <div className="pm-text"><strong>Je vous envoie un devis clair</strong>, détaillé et sans engagement.</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* REASSURANCE */}
      <section className="reassurance" ref={rf("reas")}>
        <div className="reassurance-inner">
          <div className={`reassurance-grid fu ${vi("reas") ? "vis" : ""}`}>
            {[
              { icon: "🤝", title: "Un seul interlocuteur", desc: "C'est moi du début à la fin. Pas de sous-traitance, pas de surprise." },
              { icon: "💬", title: "Pas de jargon", desc: "Je vous parle clairement, comme à un ami. Vous comprenez tout." },
              { icon: "🔒", title: "Sans engagement", desc: "Le premier échange est gratuit. On avance ensemble à votre rythme." },
              { icon: "❤️", title: "Humain avant tout", desc: "Je prends soin de chaque client comme si c'était le seul." }
            ].map((r, i) => (
              <div key={i} className="reas-item" style={{ transitionDelay: `${i * .1}s` }}>
                <div className="reas-icon">{r.icon}</div>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
