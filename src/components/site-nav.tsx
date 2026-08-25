"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type SiteNavProps = {
  active?:
    | "home"
    | "services"
    | "courses"
    | "training"
    | "internships"
    | "about"
    | "contact";
};

const links = [
  ["home", "Home", "/"],
  ["services", "Services", "/#services"],
  ["courses", "Courses", "/courses"],
  ["training", "Training", "/#training"],
  ["internships", "Internships", "/internships"],
  ["about", "About", "/#about"],
  ["contact", "Contact", "/contact"],
] as const;

export function SiteNav({ active }: SiteNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="nav-wrap" aria-label="Main navigation">
      <Link className="brand" href="/">
        <img className="brand-logo" src="/tomverse-logo.png" alt="TomVerse" />
      </Link>
      <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
        {links.map(([key, label, href]) => (
          <Link
            className={active === key ? "active" : undefined}
            href={href}
            key={key}
            aria-current={active === key ? "page" : undefined}
            onClick={() => setMobileMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
      </div>
      <div className="nav-actions">
        <Link className="login-link" href="/login">
          Login
        </Link>
        <Link className="register-link" href="/register">
          Register
        </Link>
        <Link className="button button-dark" href="/courses">
          Get started <ArrowUpRight size={16} />
        </Link>
      </div>
      <button
        className="menu-button"
        aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        type="button"
        onClick={() => setMobileMenuOpen((prev) => !prev)}
      >
        {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </nav>
  );
}
