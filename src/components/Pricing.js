import React from "react";

export default function Pricing() {
  return (
    <section id="pricing" className="section alt">
      <div className="container">
        <h2>Pricing</h2>
        <div className="pricing">
          <div className="price-card"><h3>Starter</h3><p className="price">₹49,000</p></div>
          <div className="price-card popular"><h3>Growth</h3><p className="price">₹1,49,000</p></div>
          <div className="price-card popular"><h3>Offer</h3><p className="price">₹1,49,000-50%</p></div>
          <div className="price-card"><h3>Scale</h3><p className="price">Custom</p></div>
        </div>
      </div>
    </section>
  );
}
