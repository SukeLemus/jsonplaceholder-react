import { Link } from 'react-router-dom';

const features = [
  {
    icon: '👥',
    title: 'Usuarios',
    text: 'Consulta los usuarios con su nombre, correo y empresa, y revisa sus publicaciones.',
    to: '/usuarios',
    cta: 'Ver usuarios',
  },
  {
    icon: '📝',
    title: 'Publicaciones',
    text: 'Explora, crea, edita y elimina publicaciones con formularios validados.',
    to: '/publicaciones',
    cta: 'Ver publicaciones',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero__tag">React · React Router · Hooks</span>
        <h1 className="hero__title">
          Explora la API <span className="accent">JSONPlaceholder</span>
        </h1>
        <p className="hero__text">
          Una aplicación web que consume datos reales de una API pública: usuarios,
          publicaciones y operaciones de creación, edición y eliminación.
        </p>
        <div className="hero__actions">
          <Link to="/usuarios" className="btn btn--primary btn--lg">
            Ver usuarios
          </Link>
          <Link to="/publicaciones" className="btn btn--ghost btn--lg">
            Ver publicaciones
          </Link>
        </div>
      </section>

      <section className="grid grid--2">
        {features.map((f) => (
          <article key={f.to} className="card feature-card">
            <div className="feature-card__icon" aria-hidden="true">
              {f.icon}
            </div>
            <h2>{f.title}</h2>
            <p className="muted">{f.text}</p>
            <Link to={f.to} className="link-arrow">
              {f.cta} →
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
