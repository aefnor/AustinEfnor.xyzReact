import React from 'react';
import { HashRouter, NavLink, Link, Switch, Route } from 'react-router-dom';
import About from './screens/About';
import Projects from './screens/Projects';
import Resume from './screens/Resume';
import portrait from './assets/austin-headshot.jpg';
import internSupply from './assets/InternSupply.png';
import foodNinja from './assets/FoodNinja.png';
import './redesign.css';

function Landing() {
  return (
    <>
      <section className="intro">
        <div>
          <p className="eyebrow">Austin Efnor / Developer portfolio</p>
          <h1>I build things<br />for the <em>web.</em></h1>
          <p className="intro-copy">A collection of projects I’ve built, ideas I’ve explored, and a little about me along the way.</p>
          <Link className="primary-link" to="/portfolio">Explore my work <span aria-hidden="true">↗</span></Link>
        </div>
        <figure className="portrait"><img src={portrait} alt="Austin Efnor" /></figure>
      </section>
      <section className="selected" aria-labelledby="work-title">
        <div className="section-header"><h2 id="work-title">Selected work</h2><Link to="/portfolio">All projects ↗</Link></div>
        <div className="project-grid">
          <Link className="project-card" to="/portfolio"><img src={internSupply} alt="" loading="lazy" /><span>InternSupply <b aria-hidden="true">↗</b></span></Link>
          <Link className="project-card" to="/portfolio"><img src={foodNinja} alt="" loading="lazy" /><span>Food Ninja <b aria-hidden="true">↗</b></span></Link>
        </div>
      </section>
    </>
  );
}

function Contact() {
  const subject = import.meta.env.VITE_CONTACT_SUBJECT || '[AUSTINEFNOR-WEBSITE] New message';

  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <h1 id="contact-title">Get in touch.</h1>
      <form action="https://formsubmit.co/adefnor@gmail.com" method="post">
        <input type="hidden" name="_subject" value={subject} />
        <label>Name<input name="name" autoComplete="name" maxLength={120} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>Message<textarea name="message" rows={6} maxLength={5000} required /></label>
        <button className="primary-link" type="submit">Send message</button>
      </form>
      <p>Prefer email? <a href="mailto:adefnor@gmail.com">adefnor@gmail.com</a></p>
    </section>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="portfolio-shell">
        <header className="site-header">
          <Link className="wordmark" to="/">Austin Efnor<span>.</span></Link>
          <nav aria-label="Main navigation">
            <NavLink exact to="/">Home</NavLink>
            <NavLink to="/portfolio">Work</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/resume">Resume</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </header>
        <main>
          <Switch>
            <Route path="/portfolio"><div className="inner-page"><Projects /></div></Route>
            <Route path="/about"><div className="inner-page"><About /></div></Route>
            <Route path="/resume"><div className="inner-page"><Resume /></div></Route>
            <Route path="/contact" component={Contact} />
            <Route component={Landing} />
          </Switch>
        </main>
        <footer className="site-footer">
          <span>Austin Efnor</span>
          <a href="https://github.com/aefnor">GitHub ↗</a>
          <a href="https://www.instagram.com/austinefnor">Instagram ↗</a>
        </footer>
      </div>
    </HashRouter>
  );
}
