import React from "react";
import "./Header.css";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="header px-10 py-4 flex justify-between items-center">
      <div className="logo">
        <img src="/Innosyntax logo.png" alt="Innosyntax logo" className="h-[85px] w-[146px]" />
      </div>

      <button className="menu-button" onClick={toggleMenu}>
        &#9776;
      </button>

      <nav className={`nav flex space-x-8 ${isOpen ? "nav-open" : ""}`}>
        <a href="#" className="text-white text-sm hover:text-gray-400">Home</a>
        <a href="#" className="text-white text-sm hover:text-gray-400">About Us</a>
        <a href="#" className="text-white text-sm hover:text-gray-400">Services</a>
        <a href="#" className="text-white text-sm hover:text-gray-400">Contact Us</a>
      </nav>
    </header>
  );
};

export default Header;
