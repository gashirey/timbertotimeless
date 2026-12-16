"use client";

import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" width={46} height={46} />
          <span className="brand-text">
            Timber to Timeless
            <span>Central Virginia</span>
          </span>
        </a>

        <nav
          id="navLinks"
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a className="nav-phone" href={site.phoneHref}>
            <small>Call or text</small>
            <strong>{site.phone}</strong>
          </a>
          <a className="btn btn-primary" href="#contact">
            Get a Free Quote
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="navLinks"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
