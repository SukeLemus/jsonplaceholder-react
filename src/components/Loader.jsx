export default function Loader({ text = 'Cargando...' }) {
  return (
    <div className="state" role="status">
      <div className="spinner" aria-hidden="true" />
      <p className="muted">{text}</p>
    </div>
  );
}
