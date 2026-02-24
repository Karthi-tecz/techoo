import React from "react";

export default function Consulting() {
  // Card data
  const consultingItems = [
    {
      title: "AI readiness assessment",
      content: "Evaluate your data, infrastructure, and team readiness for AI adoption.",
    },
    {
      title: "Governance & risk",
      content: "Frameworks to manage compliance, ethics, and responsible AI practices.",
    },
    {
      title: "MLOps & observability",
      content: "Deploy, monitor, and scale models with robust pipelines and tooling.",
    },
  ];

  return (
    <section id="consulting" className="section alt">
      <div className="container">
        <h2>Consulting Offerings</h2>

        {/* Cards */}
        <div className="card-grid">
          {consultingItems.map((item, i) => (
            <div key={i} className="card hover-rise">
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
