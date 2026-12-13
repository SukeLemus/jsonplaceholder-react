import { useMemo, useRef, useState } from 'react';
import {
  createPost,
  deletePost,
  getPosts,
  getUsers,
  isServerPost,
  updatePost,
} from '../api/jsonplaceholder';
import useFetch from '../hooks/useFetch';
import { useNotify } from '../context/NotificationContext';
import PageHeader from '../components/PageHeader';
import PostForm from '../components/PostForm';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 12;

export default function Posts() {
  const notify = useNotify();
  const {
    data: posts,
    setData: setPosts,
    loading,
    error,
    retry,
  } = useFetch((signal) => getPosts(signal), []);
  const { data: users } = useFetch((signal) => getUsers(signal), []);

  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const formRef = useRef(null);
  const localId = useRef(100);

  const authorById = useMemo(
    () => Object.fromEntries((users ?? []).map((u) => [u.id, u.name])),
    [users]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (posts ?? []).filter(
      (p) => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }, [posts, query]);

  // POST / PUT
  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editing) {
        // Las publicaciones creadas localmente no existen en el servidor.
        const updated = isServerPost(editing.id)
          ? await updatePost(editing.id, values)
          : { ...editing, ...values };
        setPosts((list) =>
          list.map((p) => (p.id === editing.id ? { ...p, ...updated, id: editing.id } : p))
        );
        notify(`Publicación #${editing.id} editada correctamente.`);
        setEditing(null);
      } else {
        await createPost(values);
        // JSONPlaceholder siempre responde id 101; generamos uno único local.
        localId.current = Math.max(localId.current, ...(posts ?? []).map((p) => p.id)) + 1;
        const newPost = { ...values, id: localId.current };
        setPosts((list) => [newPost, ...(list ?? [])]);
        notify('Publicación creada correctamente.');
      }
      return true;
    } catch (err) {
      notify(`No se pudo guardar: ${err.message}`, 'error');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE
  const handleDelete = async (post) => {
    setDeletingId(post.id);
    try {
      if (isServerPost(post.id)) await deletePost(post.id);
      setPosts((list) => list.filter((p) => p.id !== post.id));
      if (editing?.id === post.id) setEditing(null);
      notify(`Publicación #${post.id} eliminada.`);
    } catch (err) {
      notify(`No se pudo eliminar: ${err.message}`, 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (post) => {
    setEditing(post);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHeader
        title="Publicaciones"
        subtitle="GET /posts · POST, PUT y DELETE sobre JSONPlaceholder"
      />

      <div className="layout-split">
        <aside ref={formRef} className="layout-split__side">
          <PostForm
            key={editing ? `edit-${editing.id}` : 'new'}
            initialValues={editing}
            users={users ?? []}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
            submitting={submitting}
          />
          <p className="small muted note">
            JSONPlaceholder simula las escrituras: los cambios se reflejan en la app pero no
            se guardan en el servidor.
          </p>
        </aside>

        <section className="layout-split__main">
          <div className="toolbar">
            <input
              type="search"
              className="search"
              placeholder="Buscar publicaciones"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              aria-label="Buscar publicaciones"
            />
            {posts && (
              <span className="small muted">
                {filtered.length} de {posts.length} publicaciones
              </span>
            )}
          </div>

          {loading && <Loader text="Cargando publicaciones..." />}
          {error && <ErrorMessage message={error} onRetry={retry} />}

          {!loading && !error && filtered.length === 0 && (
            <EmptyState
              message={
                query
                  ? 'Ninguna publicación coincide con tu búsqueda.'
                  : 'Aún no hay publicaciones. ¡Crea la primera con el formulario!'
              }
            />
          )}

          {!loading && !error && filtered.length > 0 && (
            <>
              <div className="grid grid--2">
                {filtered.slice(0, visible).map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    author={authorById[post.userId]}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    deleting={deletingId === post.id}
                  />
                ))}
              </div>
              {visible < filtered.length && (
                <div className="center">
                  <button
                    className="btn btn--ghost"
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  >
                    Cargar más
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
