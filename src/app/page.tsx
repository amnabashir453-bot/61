"use client";

import React, { useState, useRef, FormEvent } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    setName("");
    setEmail("");
    setMessage("");
  }

  function scrollToId(id: string) {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="site-root">
      <header className="topbar">
        <div className="brand" onClick={() => scrollToId("home")}>
          <div className="logo">PW</div>
          <div className="title">Professional • High‑Level Website</div>
        </div>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <a onClick={() => scrollToId("home")}>Home</a>
          <a onClick={() => scrollToId("about")}>About</a>
          <a onClick={() => scrollToId("contact")}>Contact</a>
        </nav>

        <button className="hamburger" onClick={() => setMenuOpen((s) => !s)} aria-label="menu">
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-inner container">
            <h1 className="hero-title">Welcome to your elegant, professional site</h1>
            <p className="hero-sub">Unique theme with a vibrant purple–blue gradient, smooth design, and responsive layout — all inside page.tsx.</p>

            <div className="hero-actions">
              <button onClick={() => scrollToId("about")} className="btn primary">Explore About</button>
              <button onClick={() => scrollToId("contact")} className="btn ghost">Get in Touch</button>
            </div>

            <div className="showcase">
              <div className="card">
                <h3>Modern visuals</h3>
                <p>Bright neon gradients and glassy cards provide a high-level, eye-catching theme.</p>
              </div>
              <div className="card">
                <h3>All-in-one file</h3>
                <p>Just paste into app/page.tsx. No external styles or installs needed.</p>
              </div>
            </div>
          </div>

          <svg className="hero-decor" viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <path d="M0,200 C150,300 350,100 800,200 L800 400 L0 400 Z" fill="url(#g1)" opacity="0.12" />
          </svg>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2>About — Crafted with care</h2>
            <p className="lead">This page is designed with a premium neon gradient theme for a modern and professional look.</p>

            <div className="grid">
              <article>
                <h3>Design philosophy</h3>
                <p>Readable typography, glowing accents, and gradients for a futuristic feel.</p>
              </article>

              <article>
                <h3>Accessibility</h3>
                <p>Keyboard-friendly, responsive, and semantic — so everyone can enjoy it.</p>
              </article>

              <article>
                <h3>Extendable</h3>
                <p>Easily hook the contact form to an API or add new themed sections.</p>
              </article>
            </div>

            <div className="team">
              <div className="team-note">Replace the placeholder below with an &lt;img&gt; of your choice.</div>

              <div className="image-area">
                <div className="img-placeholder">Your artwork here</div>
                <div className="image-controls">
                  <input ref={fileInputRef} type="file" accept="image/*" hidden />
                  <button onClick={() => fileInputRef.current?.click()} className="btn">Upload image</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2>Contact</h2>
            <p className="lead">This is a frontend demo form with a glowing modern theme.</p>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                <span>Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your full name" />
              </label>

              <label>
                <span>Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@domain.com" />
              </label>

              <label>
                <span>Message</span>
                <textarea rows={6} value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="Tell us about your project" />
              </label>

              <div className="form-actions">
                <button type="submit" className="btn primary">Send Message</button>
                <button type="button" className="btn ghost" onClick={() => { setName(""); setEmail(""); setMessage(""); }}>Clear</button>
              </div>

              {submitted && <div className="submitted">Thank you — your message has been captured (demo).</div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container small">
          <div>© {new Date().getFullYear()} ProfessionalSite — Neon Theme</div>
          <div className="foot-links">
            <a onClick={() => scrollToId("home")}>Home</a>
            <a onClick={() => scrollToId("about")}>About</a>
            <a onClick={() => scrollToId("contact")}>Contact</a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --bg: #0b0f1a;
          --card: rgba(255,255,255,0.05);
          --muted: rgba(255,255,255,0.75);
          --accent-1: 168, 85, 247; /* purple */
          --accent-2: 59, 130, 246;  /* blue */
        }

        * { box-sizing: border-box; }
        html,body,#__next { height: 100%; }
        body { margin:0; font-family: Inter, system-ui, sans-serif; background: linear-gradient(160deg, rgba(var(--accent-1),0.2), rgba(var(--accent-2),0.2) 70%), #0b0f1a; color: #eaeaea; }

        .container { max-width:1100px; margin:0 auto; padding:48px 28px; }
        .container.small { padding:20px 28px; display:flex; justify-content:space-between; align-items:center; }

        .topbar{ position:sticky; top:0; backdrop-filter: blur(10px); background: rgba(15,23,42,0.7); display:flex; align-items:center; justify-content:space-between; padding:12px 28px; }
        .brand{ display:flex; align-items:center; gap:12px; cursor:pointer; }
        .logo{ width:44px; height:44px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:700; background: linear-gradient(135deg, rgba(var(--accent-1),1), rgba(var(--accent-2),1)); color:#fff; }
        .title{ font-weight:600; }

        .nav{ display:flex; gap:18px; align-items:center; }
        .nav a{ cursor:pointer; padding:8px 12px; border-radius:8px; transition: all .2s; color:var(--muted); }
        .nav a:hover{ color:#fff; background:rgba(var(--accent-1),0.2); }

        .hamburger{ display:none; background:none; border:0; padding:8px; gap:6px; flex-direction:column; }
        .hamburger span{ width:22px; height:2px; background:var(--muted); border-radius:2px; }

        .hero{ padding:80px 0 30px 0; position:relative; }
        .hero-inner{ display:flex; flex-direction:column; gap:22px; }
        .hero-title{ font-size: clamp(28px, 4vw, 48px); font-weight:800; background: linear-gradient(90deg, rgba(var(--accent-1),1), rgba(var(--accent-2),1)); -webkit-background-clip:text; color:transparent; }
        .hero-sub{ color: rgba(230,230,250,0.85); max-width:720px; }

        .hero-actions{ display:flex; gap:12px; margin-top:6px; }
        .btn{ border:0; padding:10px 14px; border-radius:12px; font-weight:600; cursor:pointer; }
        .btn.primary{ background: linear-gradient(90deg, rgba(var(--accent-1),1), rgba(var(--accent-2),1)); color:#fff; }
        .btn.ghost{ background:transparent; border:1px solid rgba(255,255,255,0.2); color:var(--muted); }

        .showcase{ display:flex; gap:14px; margin-top:28px; }
        .card{ background:var(--card); padding:18px; border-radius:12px; box-shadow: 0 8px 30px rgba(0,0,0,0.5); }

        .about{ padding:48px 0; }
        .lead{ margin-bottom:20px; }
        .grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap:18px; }
        .grid article{ background: var(--card); padding:18px; border-radius:10px; }

        .team{ margin-top:28px; }
        .img-placeholder{ width:280px; height:160px; border-radius:10px; display:flex; align-items:center; justify-content:center; background: rgba(255,255,255,0.06); color:rgba(255,255,255,0.7); border:1px dashed rgba(255,255,255,0.2); }

        .contact{ padding:48px 0 120px 0; background: rgba(20,20,35,0.5); }
        .contact-form{ display:grid; grid-template-columns: 1fr 1fr; gap:12px; }
        .contact-form label{ display:flex; flex-direction:column; gap:6px; }
        input, textarea{ background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.2); padding:12px; border-radius:10px; color: #fff; }
        input:focus, textarea:focus{ border-color: rgba(var(--accent-2),0.9); box-shadow:0 0 8px rgba(var(--accent-1),0.7); }
        .form-actions{ grid-column:1 / -1; display:flex; gap:12px; margin-top:6px; }
        .submitted{ margin-top:12px; background: linear-gradient(90deg, rgba(var(--accent-1),0.2), rgba(var(--accent-2),0.2)); padding:10px 12px; border-radius:10px; color:#fff; }

        .footer{ border-top:1px solid rgba(255,255,255,0.1); padding:18px 0; margin-top:30px; text-align:center; }
        .foot-links a{ margin-left:14px; cursor:pointer; color:var(--muted); }

        @media (max-width:900px){
          .grid{ grid-template-columns: 1fr; }
          .contact-form{ grid-template-columns: 1fr; }
          .showcase{ flex-direction:column; }
          .hamburger{ display:flex; }
          .nav{ position:fixed; right:12px; top:72px; background:#1a1f33; border-radius:12px; padding:12px; flex-direction:column; gap:8px; opacity:0; pointer-events:none; transition:all .2s; }
          .nav.open{ opacity:1; pointer-events:auto; }
        }
      `}</style>
    </div>
  );
}
