"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, getPrefetchSetting } from "../../lib/routes";
import { logout } from "../../login/actions";

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState(null);

  const menuOpen = openForPath === pathname;

  // Check whether the current navigation link is active
  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setOpenForPath(null);

  const toggleMenu = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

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
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation Links and Buttons */}
        <div className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <nav id="main-navigation" aria-label="Main navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={getPrefetchSetting(link.href)}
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

          {/* Logout + Apply button grouped together */}
          <div className="nav-actions">
            {/* Logout is a form (POST), not a link — safer than a GET logout URL.
                The server action deletes the session cookie and goes to /login. */}
            <form action={logout}>
              <button type="submit" className="nav-login">
                Logout
              </button>
            </form>

            {/* Apply for Visa Button */}
            <Link
              href="/apply"
              prefetch={getPrefetchSetting("/apply")}
              className="nav-apply-btn"
              onClick={closeMenu}
            >
              Apply for Visa
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}