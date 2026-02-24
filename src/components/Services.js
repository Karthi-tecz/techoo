import React from "react";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2>Services</h2>
        <p>Full-stack delivery from prototype to production.</p>
        <div className="card-grid services-grid">
          <div className="card"><h3>Product engineering</h3><p>Oversees innovation, design, prototyping, testing (validation & verification), production, and post-launch support.</p></div>
          <div className="card"><h3>Data platforms</h3><p>A data platform is a unified technology system that collects, stores, processes, analyzes, and governs an organization's data.</p></div>
          <div className="card"><h3>Model development</h3><p>FModel development is the iterative process of building, training, and refining computational models (especially AI/ML) to solve problems, involving stages like data prep, algorithm selection, training, evaluation, deployment, and monitoring.</p></div>
          <div className="card"><h3>Cybersecurity</h3><p>Cybersecurity is the practice of protecting computer systems, networks, devices, and data from digital attacks.</p></div>
          <div className="card"><h3>Web development</h3><p>Web development is the process of creating and maintaining websites and web applications, involving technical skills like coding (HTML, CSS, JavaScript for the front-end; server-side languages for the back-end).</p></div>
          <div className="card"><h3>DevOps</h3><p>Developers and Ops work together, not in separate silos, across the entire software lifecycle.</p></div>
          <div className="card"><h3>AWS+Azure+GCP</h3><p>Cloud computing delivers on-demand computing services—like storage, databases, software, and analytics.</p></div>
          <div className="card"><h3>Data Science</h3><p>Data science is an interdisciplinary field that uses statistics, computer science, and domain expertise to analyze complex data, extract meaningful insights.</p></div>
        
        </div>
      </div>
    </section>
  );
}
