"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mmenuRef = useRef<HTMLDivElement>(null);

  const openMenu = () => {
    setMenuOpen(true);
    if (mmenuRef.current) {
      gsap.to(mmenuRef.current, {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.55,
        ease: "expo.out",
      });
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    if (mmenuRef.current) {
      gsap.to(mmenuRef.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.4,
        ease: "power3.in",
      });
    }
  };

  return (
    <>
      <header className="site wrap" id="hdr">
        <a href="#top" aria-label="Kurt USA home">
          <span className="tape">Kurt USA.</span>
        </a>
        <nav className="primary" aria-label="Primary">
          <a href="#demanet">Bite suits</a>
          <a href="#sleeves">Sleeves</a>
          <a href="#shop">Bite developers</a>
          <a href="#shop">Leads &amp; lines</a>
          <a href="#vest">K9 vests</a>
          <a href="#custom">Custom shop</a>
        </nav>
        <div className="h-actions">
          <label className="search">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" placeholder="Search gear" aria-label="Search" />
          </label>
          <button
            type="button"
            className="icon-btn menu-btn"
            id="menu-open"
            aria-label="Menu"
            onClick={openMenu}
          >
            Menu
          </button>
          <button
            type="button"
            className="icon-btn"
            id="cart-open"
            aria-label="Cart"
            onClick={onOpenCart}
          >
            Cart <b id="cart-count">{cartCount}</b>
          </button>
        </div>
      </header>

      <div id="mmenu" ref={mmenuRef} aria-hidden={!menuOpen}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.6rem",
          }}
        >
          <span className="tape">Kurt USA.</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            id="menu-close"
            onClick={closeMenu}
          >
            Close
          </button>
        </div>
        <a href="#demanet" onClick={closeMenu}>
          Bite suits <span>01</span>
        </a>
        <a href="#sleeves" onClick={closeMenu}>
          Sleeves <span>02</span>
        </a>
        <a href="#shop" onClick={closeMenu}>
          Bite developers <span>03</span>
        </a>
        <a href="#shop" onClick={closeMenu}>
          Leads &amp; lines <span>04</span>
        </a>
        <a href="#vest" onClick={closeMenu}>
          K9 vests <span>05</span>
        </a>
        <a href="#custom" onClick={closeMenu}>
          Custom shop <span>06</span>
        </a>
      </div>
    </>
  );
}
