import { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Tarjeta de publicación. Si recibe onEdit/onDelete muestra las acciones.
 */
export default function PostCard({ post, author, onEdit, onDelete, deleting = false }) {
  const [confirming, setConfirming] = useState(false);
  const hasActions = onEdit || onDelete;

  return (
    <article className="card post-card">
      <div className="post-card__meta">
        <span className="badge">#{post.id}</span>
        {author && (
          <Link to={`/usuarios/${post.userId}`} className="small">
            {author}
          </Link>
        )}
      </div>
      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__body">{post.body}</p>

      {hasActions && (
        <div className="post-card__actions">
          {confirming ? (
            <>
              <span className="small muted">¿Eliminar esta publicación?</span>
              <button
                className="btn btn--danger btn--sm"
                onClick={() => onDelete(post)}
                disabled={deleting}
              >
                {deleting ? 'Eliminando...' : 'Sí, eliminar'}
              </button>
              <button
                className="btn btn--ghost btn--sm"
                onClick={() => setConfirming(false)}
                disabled={deleting}
              >
                Cancelar
              </button>
            </>
          ) : (
            <>
              {onEdit && (
                <button className="btn btn--ghost btn--sm" onClick={() => onEdit(post)}>
                  Editar
                </button>
              )}
              {onDelete && (
                <button
                  className="btn btn--danger-ghost btn--sm"
                  onClick={() => setConfirming(true)}
                >
                  Eliminar
                </button>
              )}
            </>
          )}
        </div>
      )}
    </article>
  );
}
