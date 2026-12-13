import { useState } from 'react';
import { getUsers } from '../api/jsonplaceholder';
import useFetch from '../hooks/useFetch';
import PageHeader from '../components/PageHeader';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function Users() {
  const { data: users, loading, error, retry } = useFetch((signal) => getUsers(signal), []);
  const [query, setQuery] = useState('');

  const filtered = (users ?? []).filter((u) => {
    const q = query.trim().toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.company.name.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <PageHeader title="Usuarios" subtitle="Datos obtenidos de GET /users">
        <input
          type="search"
          className="search"
          placeholder="Buscar por nombre, correo o empresa"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar usuarios"
        />
      </PageHeader>

      {loading && <Loader text="Cargando usuarios..." />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          message={query ? 'Ningún usuario coincide con tu búsqueda.' : 'La API no devolvió usuarios.'}
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid--3">
          {filtered.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </>
  );
}
