// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.jpg'; // ajuste o caminho da logo

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 500 && isOpen) setIsOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  return (
    <nav className="bg-blue-600 shadow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* LOGO à esquerda */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Card Facility Logo"
              className="h-8 w-auto max-w-[120px]"
            />
          </Link>

          {/* LINKS à direita — mais espaço: space-x-16 = 4rem entre links */}
          <div className="hidden min-[501px]:flex space-x-16">
            <Link to="/" className="text-white hover:text-gray-200">Home</Link>
            <Link to="/menu" className="text-white hover:text-gray-200">Menu</Link>
            <Link to="/admin" className="text-white hover:text-gray-200">Admin</Link>
          </div>

          {/* BOTÃO HAMBÚRGUER — apenas ≤500px */}
          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="hidden max-[500px]:inline-flex items-center justify-center text-white hover:text-gray-200 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`${isOpen ? 'block' : 'hidden'} min-[501px]:hidden bg-blue-700 px-4 pt-2 pb-3 space-y-2`}
      >
        <Link to="/" className="block text-white hover:bg-blue-600 rounded-md px-3 py-2">Home</Link>
        <Link to="/menu" className="block text-white hover:bg-blue-600 rounded-md px-3 py22">Menu</Link>
        <Link to="/admin" className="block text-white hover:bg-blue-600 rounded-md px-3 py-2">Admin</Link>
      </div>
    </nav>
  );
}
