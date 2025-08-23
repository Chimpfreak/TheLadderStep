import React, { useEffect, useState, useRef, useMemo } from "react";

/* ============================================================================
 *  The LadderStep HR – single-file landing page
 *  Colours now match the blue / white dashboard theme.
 * ========================================================================== */

const LadderStepLanding = ({ onContact = () => {} }) => {
  /* ---------- state & refs ------------------------------------------------ */
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sections = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "features", label: "Features" },
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "testimonials", label: "Testimonials" },
      { id: "contact", label: "Contact" }
    ],
    []
  );

  const refs = useRef(
    sections.reduce((acc, s) => {
      acc[s.id] = React.createRef();
      return acc;
    }, {})
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = refs.current[id]?.current;
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  /* ---------- contact form ----------------------------------------------- */
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name || !email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/) || message.length < 10) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    fetch(`${process.env.REACT_APP_BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStatus("sent");
          setFormData({ name: "", email: "", message: "" });
        } else {
          setStatus("error");
        }
      })
      .catch(() => setStatus("error"));
  };

  /* ---------- data -------------------------------------------------------- */
  const FEATURES = [
    { icon: "🔄", title: "HR Transformation", desc: "Strategic consulting & implementation." },
    { icon: "📊", title: "Research-Oriented", desc: "Data-driven, evidence-based solutions." },
    { icon: "🌍", title: "Global Delivery", desc: "Serving clients across markets." },
    { icon: "⚡", title: "Proactive Approach", desc: "Anticipating trends & challenges." },
    { icon: "🎯", title: "Strategic Partner", desc: "Support at every ladder step." },
    { icon: "🚀", title: "Business Growth", desc: "HR as a driver of advantage." }
  ];

  const SERVICES = [
    {
      title: "HR Handbook",
      desc:
        "Professionally curated manuals that boost connection & cut attrition through clear policies."
    },
    {
      title: "Performance Management System",
      desc:
        "Custom KPIs & dashboards to track discipline, diligence, and eliminate red flags early."
    },
    {
      title: "Recruitment",
      desc: "Outsource hiring so you focus on core business while we secure perfect talent fits."
    },
    {
      title: "Corporate Training",
      desc:
        "Industry-specific soft-skills programmes from leadership to emotional intelligence."
    }
  ];

  const TESTIMONIALS = [
    {
      name: "Rajesh Sharma",
      role: "HR Director, TechVision Solutions",
      quote:
        "LadderStep’s research-oriented approach transformed our HR function and reduced attrition by 40 %."
    },
    {
      name: "Priya Mehta",
      role: "CEO, Global Manufacturing Ltd",
      quote:
        "The performance dashboard delivered ROI in months and gave us unprecedented workforce visibility."
    },
    {
      name: "Amit Patel",
      role: "Operations Head, Innovative Services Inc",
      quote:
        "Recruitment outsourcing let us focus on growth while they found talent that fits our culture."
    },
    {
      name: "Sunita Iyer",
      role: "Managing Director, Strategic Consulting Group",
      quote:
        "Tailored leadership training was exceptional and immediately impactful across teams."
    }
  ];

  /* ---------- JSX --------------------------------------------------------- */
  return (
    <div className="ls-root">
      <style>{CSS}</style>

      {/* ---------- header / nav ---------- */}
      <header className={`ls-nav ${scrolled ? "ls-nav--scrolled" : ""}`}>
        <div className="ls-container ls-nav-inner">
          <div className="ls-logo" onClick={() => scrollTo("home")}> 
            <span className="ls-logo-mark">L</span> The LadderStep HR
          </div>

          <nav className={`ls-menu ${mobileOpen ? "open" : ""}`}>
            {sections.map((s) => (
              <button key={s.id} onClick={() => scrollTo(s.id)} className="ls-menu-link">
                {s.label}
              </button>
            ))}
            <button className="ls-btn ls-btn--ghost" onClick={() => scrollTo("contact")}> 
              Get in Touch
            </button>
            <button className="ls-btn ls-btn--primary" style={{marginLeft: 0}} onClick={() => window.location.href = '/login'}>
              Login
            </button>
          </nav>

          <button
            className={`ls-burger ${mobileOpen ? "active" : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section id="home" ref={refs.current.home} className="ls-hero">
          <div className="ls-container ls-hero-grid">
            <div className="ls-hero-copy">
              <h1>
                Transform your HR.
                <br />
                Elevate your people.
              </h1>
              <p>
                LadderStep Human Consulting partners with you to break down silos, drive
                collaboration, and turn HR into a powerful engine of business growth.
              </p>
              <div className="ls-cta">
                <button className="ls-btn ls-btn--primary" onClick={() => scrollTo("services")}>
                  Our Services
                </button>
                <button className="ls-btn ls-btn--ghost" onClick={() => scrollTo("about")}>
                  Learn More
                </button>
              </div>
            </div>
            <img
              className="ls-hero-img"
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
              alt="Consulting illustration"
            />
          </div>
        </section>

        {/* ---------- features ---------- */}
        <section id="features" ref={refs.current.features} className="ls-section">
          <div className="ls-container">
            <h2 className="ls-section-title">Core Capabilities</h2>
            <div className="ls-grid-3">
              {FEATURES.map((f) => (
                <div key={f.title} className="ls-card">
                  <div className="ls-card-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- about ---------- */}
        <section id="about" ref={refs.current.about} className="ls-section ls-section--alt">
          <div className="ls-container ls-about">
            <h2 className="ls-section-title">LADDERSTEP HUMAN CONSULTING</h2>
            <p>
              LadderStep Human Consulting is a world-class, research-oriented HR consultancy
              dedicated to transforming how organisations manage their most valuable asset — their
              people.
            </p>
            <p>
              With extensive experience, we enable companies of all sizes to boost productivity
              through strategic people management, from foundational HR administration to full
              transformation.
            </p>
            <p>We partner with you at every rung of the ladder to ensure HR drives advantage.</p>

            <h3>Vision</h3>
            <p>
              Empower clients to attract, manage and retain talent while creating workplaces where
              organisations and people thrive.
            </p>

            <h3>Core Values</h3>
            <ul className="ls-values">
              <li>
                <strong>Customer-Focus</strong> — Tailored solutions centred on client needs.
              </li>
              <li>
                <strong>Global Delivery</strong> — International best practice across markets.
              </li>
              <li>
                <strong>Proactive Approach</strong> — Anticipating challenges & opportunities.
              </li>
              <li>
                <strong>Research-Oriented</strong> — Evidence-based, data-driven insights.
              </li>
            </ul>
          </div>
        </section>

        {/* ---------- services ---------- */}
        <section id="services" ref={refs.current.services} className="ls-section">
          <div className="ls-container">
            <h2 className="ls-section-title">Our Services</h2>
            <div className="ls-grid-2">
              {SERVICES.map((s) => (
                <div key={s.title} className="ls-card ls-card--service">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- testimonials ---------- */}
        <section
          id="testimonials"
          ref={refs.current.testimonials}
          className="ls-section ls-section--alt"
        >
          <div className="ls-container">
            <h2 className="ls-section-title">What Our Clients Say</h2>
            <div className="ls-grid-2">
              {TESTIMONIALS.map((t, i) => (
                <blockquote key={i} className="ls-quote">
                  <p>“{t.quote}”</p>
                  <footer>
                    — {t.name}, {t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" ref={refs.current.contact} className="ls-section">
          <div className="ls-container ls-contact">
            <h2 className="ls-section-title">Get in Touch</h2>
            <form className="ls-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                required
              />
              <textarea
                placeholder="Message"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                required
              />
              <button className="ls-btn ls-btn--primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : status === "sent" ? "Sent ✔" : "Send Message"}
              </button>
              {status === "error" && (
                <p className="ls-form-error">Please complete the form correctly.</p>
              )}
              {status === "sent" && (
                <p className="ls-form-success">Thank you! We'll be in touch soon.</p>
              )}
            </form>

            <div className="ls-contact-info">
              <p>
                <strong>Email:</strong> info@ladderstephr.com
              </p>
              <p>
                <strong>Phone:</strong> +91 (22) 1234-5678
              </p>
              <p>
                <strong>Address:</strong> Business Hub, Corporate Plaza, Mumbai 400001
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="ls-footer">
        <div className="ls-container ls-footer-inner">
          © {new Date().getFullYear()} The LadderStep HR. All rights reserved.
          <span style={{marginLeft: 6}}>
            <a href="https://www.linkedin.com/in/hridai-krishna-metla/" target="_blank" rel="noopener noreferrer" style={{color: '#5E6CFB', textDecoration: 'none', fontWeight: 600}}>
              Made by HKM!
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default LadderStepLanding;

/* ============================================================================
 *  Blue / white dashboard-matching palette
 * ========================================================================== */
const CSS = `
:root{
  --primary:#5E6CFB;
  --primary-dark:#4a59e8;
  --bg:#f8fafc;
  --surface:#ffffff;
  --text:#1e293b;
  --text-light:#475569;
  --border:#e2e8f0;
  --muted:#64748b;
  --shadow:0 8px 18px rgba(30,41,59,.08);
}
/* reset & layout */
*{box-sizing:border-box;margin:0;padding:0}
html,body{scroll-behavior:smooth;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:var(--bg);color:var(--text)}
.ls-container{max-width:1200px;margin:0 auto;padding:0 20px}
.ls-section{padding:90px 0}
.ls-section--alt{background:var(--surface)}
.ls-section-title{font-size:32px;font-weight:800;margin-bottom:36px;text-align:center;letter-spacing:-.3px;color:var(--text)}
.ls-grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px}
.ls-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px}
.ls-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:32px;box-shadow:var(--shadow);transition:transform .25s}
.ls-card:hover{transform:translateY(-4px)}
.ls-card-icon{font-size:34px;margin-bottom:18px;color:var(--primary)}
.ls-card--service{text-align:left}
.ls-values{list-style:none;margin-top:16px;line-height:1.7;color:var(--text-light)}
.ls-btn{display:inline-flex;align-items:center;font-weight:600;border-radius:10px;padding:12px 22px;cursor:pointer;transition:.2s;border:2px solid transparent}
.ls-btn--primary{background:var(--primary);color:#fff}
.ls-btn--primary:hover{background:var(--primary-dark)}
.ls-btn--ghost{background:transparent;color:var(--primary);border-color:var(--primary)}
.ls-btn--ghost:hover{background:var(--primary);color:#fff}
.ls-form{display:grid;gap:18px;width:100%;max-width:500px}
.ls-form input,.ls-form textarea{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:14px 16px;font-size:15px;color:var(--text)}
.ls-form input:focus,.ls-form textarea:focus{outline:none;border-color:var(--primary)}
.ls-form-error{color:#dc2626;margin-top:4px}
.ls-form-success{color:#16a34a;margin-top:4px}
.ls-quote{background:var(--surface);border-left:4px solid var(--primary);padding:24px 28px;border-radius:12px;line-height:1.6;box-shadow:var(--shadow)}
.ls-quote footer{margin-top:12px;font-size:14px;color:var(--muted)}
/* nav */
.ls-nav{position:sticky;top:0;z-index:100;background:var(--surface);border-bottom:1px solid var(--border);transition:.25s}
.ls-nav--scrolled{box-shadow:0 2px 12px rgba(0,0,0,.08)}
.ls-nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px}
.ls-logo{display:flex;align-items:center;gap:10px;font-weight:800;cursor:pointer;color:var(--primary)}
.ls-logo-mark{width:30px;height:30px;border-radius:6px;background:var(--primary);display:grid;place-items:center;color:#fff;font-weight:800}
.ls-menu{display:flex;align-items:center;gap:24px}
.ls-menu-link{background:none;border:none;color:var(--muted);font-weight:600;cursor:pointer;transition:.2s}
.ls-menu-link:hover{color:var(--primary)}
.ls-burger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer}
.ls-burger span{width:24px;height:2px;background:var(--primary);transition:.25s}
.ls-burger.active span:nth-child(1){transform:translateY(6px) rotate(45deg)}
.ls-burger.active span:nth-child(2){opacity:0}
.ls-burger.active span:nth-child(3){transform:translateY(-6px) rotate(-45deg)}
/* hero */
.ls-hero{padding:110px 0 90px;background:var(--surface)}
.ls-hero-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:40px;align-items:center}
.ls-hero-copy h1{font-size:40px;font-weight:800;line-height:1.15;margin-bottom:20px;color:var(--primary-dark)}
.ls-hero-copy p{font-size:18px;line-height:1.55;margin-bottom:28px;color:var(--text-light)}
.ls-cta{display:flex;gap:16px;flex-wrap:wrap}
.ls-hero-img{width:100%;max-width:460px;border-radius:14px;box-shadow:var(--shadow)}
/* about */
.ls-about h3{font-weight:700;margin-top:32px;margin-bottom:10px}
.ls-about p{margin-top:16px;line-height:1.7;color:var(--text-light)}
/* contact */
.ls-contact{display:grid;grid-template-columns:1fr;gap:40px;max-width:800px}
.ls-contact-info p{margin-top:6px;color:var(--muted)}
/* footer */
.ls-footer{background:var(--surface);padding:32px 0;border-top:1px solid var(--border);text-align:center;font-size:14px;color:var(--muted)}
/* responsive nav */
@media(max-width:900px){
  .ls-menu{position:fixed;inset:0 0 0 auto;background:var(--surface);flex-direction:column;padding:90px 36px;transform:translateX(100%);transition:.35s;box-shadow:var(--shadow)}
  .ls-menu.open{transform:none}
  .ls-burger{display:flex}
  .ls-menu-link{font-size:20px}
}
`;
