'use client';

import { Logo, Search, Cart } from '../icons';
import './nav.css';
import { useState } from 'react';

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'logo', name: <Logo className="nav__logo" />, href: '#', type: 'icon' },
    { id: 'store', name: 'Store', href: '#', type: 'text' },
    { id: 'mac', name: 'Mac', href: '#', type: 'text' },
    { id: 'ipad', name: 'iPad', href: '#', type: 'text' },
    { id: 'iphone', name: 'iPhone', href: '#', type: 'text' },
    { id: 'watch', name: 'Watch', href: '#', type: 'text' },
    { id: 'vision', name: 'Vision', href: '#', type: 'text' },
    { id: 'airpods', name: 'AirPods', href: '#', type: 'text' },
    { id: 'tvhome', name: 'TV&Home', href: '#', type: 'text' },
    { id: 'entertainment', name: 'Entertainment', href: '#', type: 'text' },
    { id: 'accessories', name: 'Accessories', href: '#', type: 'text' },
    { id: 'support', name: 'Support', href: '#', type: 'text' },
    { id: 'search', name: <Search className="nav__search" />, href: '#', type: 'icon' },
    { id: 'cart', name: <Cart className="nav__cart" />, href: '#', type: 'icon' },
  ];

  const mobileNavItems = navItems.filter(item => item.type === 'icon');
  const menuItems = navItems.filter(item => item.type === 'text');

  return (
    <nav className="nav">
      <div className="container">
        {/* Desktop Navigation */}
        <ul className="nav__links nav__links--desktop">
          {navItems.map((item) => (
            <li key={item.id} className="nav__links__item">
              <a className="nav__link" href={item.href}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation */}
        <div className="nav__mobile">
          <div className="nav__mobile-top">
            {mobileNavItems.map((item) => (
              <a key={item.id} className="nav__link" href={item.href}>
                {item.name}
              </a>
            ))}
            <button 
              className={`nav__hamburger ${isMenuOpen ? 'nav__hamburger--open' : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
            </button>
          </div>
          
          {/* Mobile Menu */}
          <div className={`nav__mobile-menu ${isMenuOpen ? 'nav__mobile-menu--open' : ''}`}>
            <ul className="nav__mobile-links">
              {menuItems.map((item) => (
                <li key={item.id} className="nav__mobile-links__item">
                  <a className="nav__mobile-link" href={item.href} onClick={() => setIsMenuOpen(false)}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
