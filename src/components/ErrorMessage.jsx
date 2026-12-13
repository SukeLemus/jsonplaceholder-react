export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <div className="state__icon" aria-hidden="true">!</div>
      <h3>No se pudieron cargar los datos</h3>
      <p className="muted">{message}</p>
      {onRetry && (
        <button className="btn btn--primary" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
