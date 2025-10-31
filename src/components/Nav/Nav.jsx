import { Logo, Search, Cart } from '../icons';
import './nav.css';

const Nav = () => {
  const navItems = [
    { id: 'logo', name: <Logo className="nav__logo" />, href: '#' },
    { id: 'store', name: 'Store', href: '#' },
    { id: 'mac', name: 'Mac', href: '#' },
    { id: 'ipad', name: 'iPad', href: '#' },
    { id: 'iphone', name: 'iPhone', href: '#' },
    { id: 'watch', name: 'Watch', href: '#' },
    { id: 'vision', name: 'Vision', href: '#' },
    { id: 'airpods', name: 'AirPods', href: '#' },
    { id: 'tvhome', name: 'TV&Home', href: '#' },
    { id: 'entertainment', name: 'Entertainment', href: '#' },
    { id: 'accessories', name: 'Accessories', href: '#' },
    { id: 'support', name: 'Support', href: '#' },
    { id: 'search', name: <Search className="nav__search" />, href: '#' },
    { id: 'cart', name: <Cart className="nav__cart" />, href: '#' },
  ];
  return (
    <nav className="nav">
      <div className="container">
        <ul className="nav__links">
          {navItems.map((item) => (
            <li key={item.id} className="nav__links__item">
              <a className="nav__link" href={item.href}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
