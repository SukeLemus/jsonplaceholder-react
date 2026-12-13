export const POST_LIMITS = {
  title: { min: 5, max: 120 },
  body: { min: 10, max: 1000 },
};

/**
 * Valida los campos de una publicación. Devuelve un objeto con los errores
 * por campo (vacío si todo es válido).
 */
export function validatePost(values) {
  const errors = {};
  const title = values.title.trim();
  const body = values.body.trim();
  const { title: t, body: b } = POST_LIMITS;

  if (!title) errors.title = 'El título es obligatorio.';
  else if (title.length < t.min) errors.title = `El título debe tener al menos ${t.min} caracteres.`;
  else if (title.length > t.max) errors.title = `El título no puede superar ${t.max} caracteres.`;

  if (!body) errors.body = 'El contenido es obligatorio.';
  else if (body.length < b.min) errors.body = `El contenido debe tener al menos ${b.min} caracteres.`;
  else if (body.length > b.max) errors.body = `El contenido no puede superar ${b.max} caracteres.`;

  if (!values.userId) errors.userId = 'Selecciona un autor.';

  return errors;
}
