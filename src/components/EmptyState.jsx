export default function EmptyState({ title = 'No hay datos disponibles', message, children }) {
  return (
    <div className="state state--empty">
      <div className="state__icon" aria-hidden="true">∅</div>
      <h3>{title}</h3>
      {message && <p className="muted">{message}</p>}
      {children}
    </div>
  );
}
