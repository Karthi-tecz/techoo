import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Build smarter with AI.</h1>
          <p>Let’s build something extraordinary together and from rapid prototyping to production-grade systems, we turn ideas into intelligent products.</p>
          <p>Whether you’re exploring AI innovation, need consulting expertise, or want end‑to‑end services, our team is here to help you move faster, smarter, and responsibly..</p>
          <div className="hero-cta">
            <a href="#innovation" className="btn btn-primary">Explore Innovation</a>
            <a href="#consulting" className="btn btn-secondary">Consulting</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="grid-anim">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="node"></div>
              
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
