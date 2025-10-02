import React from 'react'

// Hero background image: using the image you provided
const HERO_BG = "https://i.postimg.cc/MT6572MP/me.jpg";

export default function App() {
  return (
    <div className="app">
      <header className="hero" style={{backgroundImage: `url(${HERO_BG})`}}>
        <div className="overlay">
          <h1 className="title">Koechii's Tech Arena 🚀</h1>
          <p className="subtitle">Showcasing projects, happy clients, and the works of Kipkoech Emmanuel.</p>
          <div className="cta-row">
            <a href="#projects" className="btn primary">View My Work</a>
            <a href="#contact" className="btn ghost">Contact Me</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <h2>About Kipkoech Emmanuel</h2>
          <p>Developer • Designer • Problem solver. I build apps, websites, and software that make life easier.</p>
        </section>

        <section id="projects" className="section projects">
          <h2>Selected Projects</h2>
          <div className="grid">
            <article className="card">
              <h3>Project One</h3>
              <p>Short description of a completed project.</p>
            </article>
            <article className="card">
              <h3>Project Two</h3>
              <p>Short description of a completed project.</p>
            </article>
            <article className="card">
              <h3>Project Three</h3>
              <p>Short description of a completed project.</p>
            </article>
          </div>
        </section>

        <section id="clients" className="section">
          <h2>Happy Clients</h2>
          <div className="testimonials">
            <blockquote>"Excellent work — transformed our ideas into a real app."</blockquote>
            <cite>- Happy Client</cite>
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Let's Work Together!</h2>
          <p>📞 Phone: +254117702463 / +254114706710</p>
          <p>✉️ Email: <a href="mailto:kipkoechryan@gmail.com">kipkoechryan@gmail.com</a></p>
          <p>
            <a className="btn whatsapp" href="https://wa.me/254117702463" target="_blank" rel="noreferrer">Message on WhatsApp</a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Powered by Kipkoech Emmanuel • © 2025 Koechii's Tech Arena</p>
      </footer>
    </div>
  )
}
