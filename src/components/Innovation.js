import React from "react";

export default function Innovation() {
  return (
    <section id="innovation" className="section">
      <div className="container">
        <h2>AI Innovation Highlights</h2>
        <p>Prototypes that push boundaries: LLM agents, retrieval systems, vision pipelines, and privacy-first analytics.</p>
        <div className="card-grid">
          <div className="card"><h3>Agentic workflows</h3><p>Reliable automation with tools and guardrails.</p></div>
          <div className="card"><h3>RAG systems</h3><p>Domain-grounded answers with vector search.</p></div>
          <div className="card"><h3>Vision + speech</h3><p>OCR, detection, and multilingual transcription.</p></div>
          <div className="card"><h3>Responsible AI</h3><p>Bias testing and monitoring in production.</p></div>
        </div>
      </div>
    </section>
  );
}
