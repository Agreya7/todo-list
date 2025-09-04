'use client';

import React from 'react';

export default function Home() {
  return (
    <main style={styles.page}>
      <NavBar />
      <Hero />
      <Features />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

function NavBar() {
  return (
    <header style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logo}>TodoSpark</div>
        <nav style={styles.navLinks}>
          <a href="#features" style={styles.link}>Features</a>
          <a href="#about" style={styles.link}>About</a>
          <a href="/tasks" style={styles.link}>Tasks</a>
          <a href="#contact" style={{ ...styles.link, ...styles.primaryLink }}>Get Started</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.container}>
        <h1 style={styles.heroTitle}>Organize your day with confidence</h1>
        <p style={styles.heroSubtitle}>
          A simple, fast, and delightful way to track tasks and get more done.
        </p>
        <div style={styles.heroCtas}>
          <a href="#contact" style={{ ...styles.button, ...styles.buttonPrimary }}>Start for free</a>
          <a href="#features" style={{ ...styles.button, ...styles.buttonSecondary }}>See features</a>
        </div>
      </div>
      <div style={styles.heroBackdrop} />
    </section>
  );
}

function Features() {
  const list = [
    {
      title: 'Lightning fast',
      desc: 'Instant interactions with zero clutter so you stay in flow.',
      emoji: '⚡',
    },
    {
      title: 'Focus mode',
      desc: 'Hide noise, highlight what matters, and finish important work.',
      emoji: '🎯',
    },
    {
      title: 'Cloud sync',
      desc: 'Your tasks follow you on any device, securely and reliably.',
      emoji: '☁️',
    },
  ];

  return (
    <section id="features" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>Features</h2>
        <div style={styles.cards}>
          {list.map((f) => (
            <article key={f.title} style={styles.card}>
              <div style={styles.cardEmoji}>{f.emoji}</div>
              <h3 style={styles.cardTitle}>{f.title}</h3>
              <p style={styles.cardDesc}>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ ...styles.section, ...styles.sectionAlt }}>
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>About</h2>
        <p style={styles.lead}>
          TodoSpark is a minimal task manager designed to help you focus on what
          truly moves the needle. Built with modern best practices, it combines
          speed, clarity, and just the right amount of power.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <div style={{ ...styles.container, maxWidth: 720 }}>
        <h2 style={styles.sectionTitle}>Get in touch</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const data = new FormData(form);
            const name = String(data.get('name') || '');
            alert(`Thanks, ${name}! We'll reach out shortly.`);
            form.reset();
          }}
          style={styles.form}
        >
          <div style={styles.fieldRow}>
            <div style={styles.field}>
              <label htmlFor="name" style={styles.label}>Name</label>
              <input id="name" name="name" required placeholder="Jane Doe" style={styles.input} />
            </div>
            <div style={styles.field}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input id="email" name="email" type="email" required placeholder="jane@company.com" style={styles.input} />
            </div>
          </div>
          <div style={styles.field}>
            <label htmlFor="message" style={styles.label}>Message</label>
            <textarea id="message" name="message" rows={4} placeholder="How can we help?" style={{ ...styles.input, height: 120, resize: 'vertical' }} />
          </div>
          <button type="submit" style={{ ...styles.button, ...styles.buttonPrimary, width: '100%' }}>Send message</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <span>© {new Date().getFullYear()} TodoSpark</span>
        <span style={{ opacity: 0.8 }}>Built with Next.js</span>
      </div>
    </footer>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #111827 100%)',
    color: 'white',
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial',
  },
  container: {
    width: '100%',
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 20px',
  },
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backdropFilter: 'blur(10px)',
    background: 'rgba(15, 23, 42, 0.6)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  logo: {
    padding: '14px 0',
    fontWeight: 800,
    letterSpacing: 0.2,
  },
  navLinks: {
    display: 'flex',
    gap: 16,
    alignItems: 'center',
  },
  link: {
    color: 'white',
    opacity: 0.9,
    textDecoration: 'none',
  },
  primaryLink: {
    background: 'linear-gradient(90deg, #22d3ee, #a855f7)',
    padding: '8px 14px',
    borderRadius: 999,
    fontWeight: 600,
  },
  hero: {
    position: 'relative',
    padding: '96px 0 72px',
    overflow: 'hidden',
  },
  heroBackdrop: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(800px 400px at 50% -10%, rgba(56, 189, 248, 0.25), rgba(0,0,0,0))',
    pointerEvents: 'none',
  },
  heroTitle: {
    fontSize: 'clamp(32px, 6vw, 56px)',
    lineHeight: 1.1,
    fontWeight: 800,
    letterSpacing: -0.5,
    textAlign: 'center',
    background: 'linear-gradient(90deg, #22d3ee, #a855f7)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    marginTop: 14,
    textAlign: 'center',
    opacity: 0.9,
    maxWidth: 760,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  heroCtas: {
    marginTop: 24,
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  button: {
    display: 'inline-block',
    padding: '12px 16px',
    borderRadius: 10,
    textDecoration: 'none',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.04)',
  },
  buttonPrimary: {
    background: 'linear-gradient(90deg, #22d3ee, #a855f7)',
    border: 'none',
    fontWeight: 700,
  },
  buttonSecondary: {
    opacity: 0.9,
  },
  section: {
    padding: '72px 0',
  },
  sectionAlt: {
    background: 'rgba(255,255,255,0.03)',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 800,
    textAlign: 'center',
    marginBottom: 24,
  },
  cards: {
    display: 'grid',
    gap: 16,
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  },
  card: {
    padding: 18,
    borderRadius: 12,
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  cardEmoji: {
    fontSize: 28,
  },
  cardTitle: {
    marginTop: 8,
    fontWeight: 700,
  },
  cardDesc: {
    marginTop: 6,
    opacity: 0.9,
  },
  lead: {
    textAlign: 'center',
    opacity: 0.9,
    maxWidth: 860,
    margin: '0 auto',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    padding: 20,
    borderRadius: 12,
  },
  fieldRow: {
    display: 'grid',
    gap: 12,
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  label: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    opacity: 0.8,
  },
  input: {
    background: 'rgba(17,24,39,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: 'white',
    borderRadius: 10,
    padding: '12px 14px',
    outline: 'none',
  },
  footer: {
    borderTop: '1px solid rgba(255,255,255,0.06)',
    opacity: 0.9,
    padding: '24px 0',
    textAlign: 'center',
    marginTop: 32,
  },
};
