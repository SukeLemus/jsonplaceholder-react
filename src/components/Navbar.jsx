import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/usuarios', label: 'Usuarios' },
  { to: '/publicaciones', label: 'Publicaciones' },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true">≡</span>
          PlaceholderHub
        </Link>
        <nav className="navbar__links" aria-label="Navegación principal">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
