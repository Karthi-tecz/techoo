import React, { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  return (
    <header className={`site-header ${open ? "open" : ""} ${light ? "light" : "dark"}`}>
      <div className="container header-inner">
        {/* Logo always on left */}
        <a href="/" className="logo">
          Techho@Dude<span>AI</span>
        </a>

        {/* Toggle button always visible */}
        <button
          onClick={() => setOpen(!open)}
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Navigation links */}
        <nav className={`nav ${open ? "show" : ""}`}>
          <a href="#innovation">Innovation</a>
          <a href="#consulting">Consulting</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact Us</a>
        </nav>

        {/* Right-side actions */}
        <div className="header-actions">
          <a href="#contact" className="btn btn-primary btn-sm">
            Get in Touch
          </a>
          <button
            onClick={() => setLight(!light)}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {light ? "🌞" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
