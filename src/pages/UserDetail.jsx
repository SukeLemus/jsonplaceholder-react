import { Link, useParams } from 'react-router-dom';
import { getPostsByUser, getUser } from '../api/jsonplaceholder';
import useFetch from '../hooks/useFetch';
import PageHeader from '../components/PageHeader';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function UserDetail() {
  const { id } = useParams();

  const user = useFetch((signal) => getUser(id, signal), [id]);
  const posts = useFetch((signal) => getPostsByUser(id, signal), [id]);

  const loading = user.loading || posts.loading;
  const error = user.error || posts.error;
  const retry = () => {
    user.retry();
    posts.retry();
  };

  if (loading) return <Loader text="Cargando información del usuario..." />;

  // JSONPlaceholder responde 404 para usuarios inexistentes
  if (error && user.error?.includes('404')) {
    return (
      <EmptyState title="Usuario no encontrado" message={`No existe un usuario con id ${id}.`}>
        <Link to="/usuarios" className="btn btn--primary">
          Volver a usuarios
        </Link>
      </EmptyState>
    );
  }

  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const u = user.data;
  const list = posts.data ?? [];

  return (
    <>
      <Link to="/usuarios" className="back-link">
        ← Volver a usuarios
      </Link>

      <PageHeader title={u.name} subtitle={`@${u.username}`} />

      <section className="card profile">
        <dl className="profile__grid">
          <div>
            <dt>Correo</dt>
            <dd>{u.email.toLowerCase()}</dd>
          </div>
          <div>
            <dt>Empresa</dt>
            <dd>{u.company.name}</dd>
          </div>
          <div>
            <dt>Ciudad</dt>
            <dd>{u.address.city}</dd>
          </div>
          <div>
            <dt>Sitio web</dt>
            <dd>{u.website}</dd>
          </div>
        </dl>
      </section>

      <h2 className="section-title">
        Publicaciones <span className="badge">{list.length}</span>
      </h2>

      {list.length === 0 ? (
        <EmptyState
          title="Este usuario aún no tiene publicaciones"
          message="Cuando publique algo, aparecerá aquí."
        >
          <Link to="/publicaciones" className="btn btn--primary">
            Ir a publicaciones
          </Link>
        </EmptyState>
      ) : (
        <div className="grid grid--2">
          {list.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
