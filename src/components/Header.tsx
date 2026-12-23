import React from "react";
import "./Header.css";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="menu-backdrop fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] lg:hidden"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}
      <header className="header relative z-40 box-border w-full max-w-full min-w-0 px-4 sm:px-6 md:px-10 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <a href="#home" className="logo min-w-0 shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:rounded-md" onClick={closeMenu}>
          <img
            src="/Innosyntax logo.png"
            alt="Innosyntax logo"
            className="h-11 w-auto max-h-[85px] sm:h-[72px] md:h-[85px] sm:w-[146px] object-contain"
          />
        </a>

        <button
          type="button"
          className="menu-button flex h-11 w-11 shrink-0 items-center justify-center rounded-lg sm:h-12 sm:w-12"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="site-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? "✕" : "☰"}
        </button>

        <nav
          id="site-nav"
          className={`nav flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0 md:gap-x-6 lg:gap-x-8 ${isOpen ? "nav-open" : ""}`}
        >
          <a
            href="#home"
            className="nav-link text-white text-sm sm:text-base hover:text-gray-400 py-2 px-1"
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            href="#about"
            className="nav-link text-white text-sm sm:text-base hover:text-gray-400 py-2 px-1"
            onClick={closeMenu}
          >
            About Us
          </a>
          <a
            href="#services"
            className="nav-link text-white text-sm sm:text-base hover:text-gray-400 py-2 px-1"
            onClick={closeMenu}
          >
            Services
          </a>
          <a
            href="#products"
            className="nav-link text-white text-sm sm:text-base hover:text-gray-400 py-2 px-1"
            onClick={closeMenu}
          >
            Products
          </a>
          <a
            href="#contact"
            className="nav-link text-white text-sm sm:text-base hover:text-gray-400 py-2 px-1"
            onClick={closeMenu}
          >
            Contact Us
          </a>
        </nav>
      </header>
    </>
  );
};

export default Header;
