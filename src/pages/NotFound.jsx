import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFound() {
  return (
    <EmptyState title="Página no encontrada" message="La ruta que buscas no existe.">
      <Link to="/" className="btn btn--primary">
        Ir al inicio
      </Link>
    </EmptyState>
  );
}
