import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-meta">
          <center>
          <medium>
            Copyright © 2025 Techho@DudeAI. All rights reserved.
            {" | "}
            <a href="/terms" className="footer-link">Terms</a>
            {" | "}
            <a href="/privacy" className="footer-link">Privacy</a>
          </medium></center>
        </div>
      </div>
    </footer>
  );
}

