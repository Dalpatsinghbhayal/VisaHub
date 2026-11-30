"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Explore Destinations", href: "/destinations" },
  { label: "Visa Services", href: "/visa-services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav-header">
      <div className="nav-container">
        {/* Logo: public/img/logo.png */}
        <Link href="/" className="nav-logo" onClick={closeMenu}>
          <Image
            src="/img/logo.png"
            alt="Visa Hub"
            width={140}
            height={62}
            priority
          />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className={`nav-hamburger ${menuOpen ? "nav-hamburger-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Links + CTA */}
        <div className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link ${
                      isActive(link.href) ? "nav-active" : ""
                    }`}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/apply"
            className="nav-apply-btn"
            onClick={closeMenu}
          >
            Apply for Visa
          </Link>
        </div>
      </div>
    </header>
  );
}
