import { useState } from 'react';
import { POST_LIMITS as LIMITS, validatePost } from '../utils/validatePost';

const EMPTY = { title: '', body: '', userId: '' };

const toFormValues = (post) =>
  post ? { title: post.title, body: post.body, userId: String(post.userId) } : EMPTY;

/**
 * Formulario reutilizable para crear y editar publicaciones.
 * El componente padre le pasa un `key` distinto por publicación para reiniciarlo.
 */
export default function PostForm({ initialValues, users = [], onSubmit, onCancel, submitting }) {
  const isEditing = Boolean(initialValues);
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validatePost(next));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validatePost(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validatePost(values);
    setErrors(validation);
    setTouched({ title: true, body: true, userId: true });
    if (Object.keys(validation).length > 0) return;

    const ok = await onSubmit({
      title: values.title.trim(),
      body: values.body.trim(),
      userId: Number(values.userId),
    });
    if (ok && !isEditing) {
      setValues(EMPTY);
      setTouched({});
    }
  };

  const fieldError = (name) => (touched[name] ? errors[name] : undefined);

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">{isEditing ? `Editar publicación #${initialValues.id}` : 'Nueva publicación'}</h2>

      <div className="field">
        <label htmlFor="userId">Autor</label>
        <select
          id="userId"
          name="userId"
          value={values.userId}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(fieldError('userId'))}
          className={fieldError('userId') ? 'has-error' : ''}
        >
          <option value="">Selecciona un usuario</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
        {fieldError('userId') && <p className="field__error">{fieldError('userId')}</p>}
      </div>

      <div className="field">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Escribe un título"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={LIMITS.title.max}
          aria-invalid={Boolean(fieldError('title'))}
          className={fieldError('title') ? 'has-error' : ''}
        />
        <div className="field__foot">
          {fieldError('title') ? <p className="field__error">{fieldError('title')}</p> : <span />}
          <span className="small muted">
            {values.title.trim().length}/{LIMITS.title.max}
          </span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="body">Contenido</label>
        <textarea
          id="body"
          name="body"
          rows={5}
          placeholder="Escribe el contenido de la publicación"
          value={values.body}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={LIMITS.body.max}
          aria-invalid={Boolean(fieldError('body'))}
          className={fieldError('body') ? 'has-error' : ''}
        />
        <div className="field__foot">
          {fieldError('body') ? <p className="field__error">{fieldError('body')}</p> : <span />}
          <span className="small muted">
            {values.body.trim().length}/{LIMITS.body.max}
          </span>
        </div>
      </div>

      <div className="form__actions">
        {isEditing && (
          <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Publicar'}
        </button>
      </div>
    </form>
  );
}
