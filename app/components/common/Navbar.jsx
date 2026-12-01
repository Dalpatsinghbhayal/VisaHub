"use client";

import { useState, useEffect } from "react";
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
  const [mounted, setMounted] = useState(false);

  // Check whether the component has mounted in the browser
  useEffect(() => {
    setMounted(true);
  }, []);

  // Check whether the current navigation link is active
  const isActive = (href) => {
    if (!mounted || !pathname) return false;

    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close the mobile navigation menu
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Close the mobile menu when the route changes
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <header className="nav-header">
      <div className="nav-container">
        {/* Website Logo */}
        <Link
          href="/"
          className="nav-logo"
          onClick={closeMenu}
          aria-label="Visa Hub Home"
        >
          <Image
            src="/img/logo.png"
            alt="Visa Hub"
            width={140}
            height={62}
            priority
          />
        </Link>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          className={`nav-hamburger ${menuOpen ? "nav-hamburger-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation Links and Apply Button */}
        <div className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <nav id="main-navigation" aria-label="Main navigation">
            <ul className="nav-links">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`nav-link ${active ? "nav-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Apply for Visa Button */}
          <Link href="/apply" className="nav-apply-btn" onClick={closeMenu}>
            Apply for Visa
          </Link>
        </div>
      </div>
    </header>
  );
}
