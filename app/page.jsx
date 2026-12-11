"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2,
  Github, Globe2, Linkedin, Menu, Moon, Sparkles, Sun, X,
} from "lucide-react";

const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "HTML & CSS"] },
  { group: "Frameworks", items: ["React", "Next.js", "Node.js", "Tailwind CSS"] },
  { group: "Tools", items: ["Git & GitHub", "Figma", "VS Code", "Vercel"] },
];

const projects = [
  { n: "01", title: "Personal Portfolio", kind: "WEB DEVELOPMENT · PERSONAL PROJECT", description: "A responsive portfolio built with Next.js and React to introduce Khadija, share her skills, and make it easy to get in touch.", tags: ["Next.js", "React", "CSS"], color: "lavender", mark: "KH", href: "https://github.com/khadijahaniyya" },
];

const journey = [
  { date: "2025 — NOW", title: "Computer Science Student", place: "SCEM", text: "Building a strong foundation in software development, data structures, and thoughtful product design." },
  { date: "2024 — 2025", title: "Frontend Developer · Personal Projects", place: "Independent", text: "Turning ideas into responsive web experiences and learning by shipping small projects." },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submitMessage(event) {
    event.preventDefault();
    setSent(true);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className={dark ? "site dark" : "site"}>
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}><span className="wordmark-dot" />khadija haniyya<span className="wordmark-period">.</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> OPEN TO INTERNSHIPS & COLLABORATIONS</div>
          <p className="eyebrow">HELLO, I&apos;M KHADIJA HANIYYA</p>
          <h1>I build thoughtful<br /><span>things for the web.</span></h1>
          <p className="hero-description">A computer science student who loves turning curious ideas into useful, welcoming digital experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="text-link" href="#about">A little about me <ArrowDown size={15} /></a></div>
          <div className="hero-socials"><a href="https://github.com/khadijahaniyya" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a><a href="https://www.linkedin.com/in/haniyyaabdulsamad" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a><span className="social-rule" /><span className="social-caption">STUDENT DEVELOPER</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative profile illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="profile-card"><div className="card-topline"><span>CREATIVE MIND</span><Sparkles size={16} /></div><div className="avatar">KH</div><p className="card-name">KHADIJA HANIYYA</p><p className="card-role">STUDENT · DEVELOPER</p><div className="card-divider" /><div className="card-bottom"><span><Code2 size={15} /> Building with curiosity</span><ArrowUpRight size={16} /></div></div>
          <div className="floating-chip chip-code"><Code2 size={15} /> &lt;hello world /&gt;</div><div className="floating-chip chip-location"><Globe2 size={15} /> Always learning</div><div className="art-sparkle sparkle-a">✳</div><div className="art-sparkle sparkle-b">✳</div>
        </div>
        <a className="scroll-note" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip"><div className="section-wrap intro-inner"><span className="intro-mark">✳</span><p>Curious by nature. <strong>Careful by design.</strong> Always learning what&apos;s next.</p><span className="intro-mark">✳</span></div></section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading"><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2>Good work starts<br />with <span>good questions.</span></h2></div>
        <div className="about-grid"><div className="about-story"><p className="lead">I&apos;m a student developer who enjoys making technology feel a little more human.</p><p>I like exploring how things work, sketching out ideas, and then bringing them to life one component at a time. My current focus is frontend development: building clear, responsive interfaces that are as enjoyable to use as they are to look at.</p><p>Outside of code, you might find me reading, collecting inspiration, or learning something completely new.</p><a className="text-link about-link" href="#contact">More about my journey <ArrowRight size={15} /></a></div>
          <div className="skills-card"><div className="skills-header"><div><p className="eyebrow">MY TOOLKIT</p><h3>Things I work with</h3></div><div className="skills-icon"><Code2 size={19} /></div></div>{skills.map((group) => <div className="skill-group" key={group.group}><h4>{group.group}</h4><div className="skill-pills">{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></div>)}</div>
        </div>
      </section>

      <section className="projects-section" id="projects"><div className="section-wrap"><div className="section-heading heading-row"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Little ideas,<br /><span>made real.</span></h2></div><p className="heading-aside">A few things I&apos;ve been making<br />and learning along the way.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.n}><div className={`project-art ${project.color}`}><span className="project-number">{project.n} / 01</span><div className="project-monogram">{project.mark}</div><span className="project-art-caption">BUILT WITH NEXT.JS + REACT</span></div><div className="project-details"><p className="eyebrow">{project.kind}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer">Visit GitHub profile <ArrowUpRight size={16} /></a></div></article>)}</div>
      </div></section>

      <section className="section-wrap journey-section" id="experience"><div className="section-heading heading-row"><div><p className="eyebrow">03 / THE JOURNEY SO FAR</p><h2>Learning by<br /><span>doing.</span></h2></div><p className="heading-aside">Every project and experience<br />teaches me something new.</p></div><div className="journey-list">{journey.map((item) => <article className="journey-item" key={item.title}><div className="journey-date">{item.date}</div><div className="journey-content"><span className="journey-dot" /><div><h3>{item.title}</h3><p className="journey-place">{item.place}</p><p className="journey-text">{item.text}</p></div></div><ArrowUpRight className="journey-arrow" size={18} /></article>)}</div>
        <div className="education-note"><span className="education-icon">✳</span><div><p className="eyebrow">ALSO LEARNING</p><h3>CSE · SCEM</h3><p>Computer Science · Expected graduation: 2029</p></div><span className="education-year">2029</span></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-grid"><div className="contact-copy"><p className="eyebrow">04 / SAY HELLO</p><h2>Have a good<br />idea? <span>Let&apos;s talk.</span></h2><p>I&apos;m always happy to chat about projects, opportunities, or what you&apos;re learning lately.</p><a className="email-link" href="https://www.linkedin.com/in/haniyyaabdulsamad" target="_blank" rel="noreferrer"><Linkedin size={17} /> Message me on LinkedIn <ArrowUpRight size={16} /></a></div><form className="contact-form" onSubmit={submitMessage}><div className="form-heading"><span>DROP A NOTE</span><span className="form-asterisk">✳</span></div><label htmlFor="name">Your name</label><input id="name" name="name" placeholder="How should I address you?" required /><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" required /><label htmlFor="message">What&apos;s on your mind?</label><textarea id="message" name="message" rows="3" placeholder="Tell me a little about it..." required /><button className="button button-primary form-submit" type="submit">{sent ? <>Message noted <Check size={16} /></> : <>Send a message <ArrowUpRight size={16} /></>}</button><p className="form-footnote">{sent ? "Thanks! This demo form doesn't send messages yet. Use the LinkedIn link instead." : "This demo form validates fields but does not send or store messages. Use the LinkedIn link to contact Khadija."}</p></form></div></section>

      <footer className="footer section-wrap"><a className="wordmark" href="#home"><span className="wordmark-dot" />khadija haniyya<span className="wordmark-period">.</span></a><p>Made with care & curiosity <span>✳</span> © 2026 Khadija Haniyya</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
