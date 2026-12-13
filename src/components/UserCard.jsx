import { Link } from 'react-router-dom';

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function UserCard({ user }) {
  return (
    <article className="card user-card">
      <div className="user-card__head">
        <div className="avatar" aria-hidden="true">{initials(user.name)}</div>
        <div>
          <h3 className="user-card__name">{user.name}</h3>
          <p className="muted small">@{user.username}</p>
        </div>
      </div>
      <dl className="user-card__info">
        <div>
          <dt>Correo</dt>
          <dd>
            <a href={`mailto:${user.email}`}>{user.email.toLowerCase()}</a>
          </dd>
        </div>
        <div>
          <dt>Empresa</dt>
          <dd>{user.company.name}</dd>
        </div>
      </dl>
      <Link to={`/usuarios/${user.id}`} className="btn btn--primary btn--block">
        Ver publicaciones
      </Link>
    </article>
  );
}
