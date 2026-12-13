// Capa de acceso a la API JSONPlaceholder usando fetch.
const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar ${path}`);
  }

  // DELETE devuelve un objeto vacío
  return response.json();
}

// Usuarios
export const getUsers = (signal) => request('/users', { signal });
export const getUser = (id, signal) => request(`/users/${id}`, { signal });

// Publicaciones
export const getPosts = (signal) => request('/posts', { signal });
export const getPostsByUser = (userId, signal) =>
  request(`/posts?userId=${userId}`, { signal });

export const createPost = (post) =>
  request('/posts', { method: 'POST', body: JSON.stringify(post) });

export const updatePost = (id, post) =>
  request(`/posts/${id}`, { method: 'PUT', body: JSON.stringify({ id, ...post }) });

export const deletePost = (id) => request(`/posts/${id}`, { method: 'DELETE' });

// JSONPlaceholder solo tiene 100 publicaciones reales. Las creadas en la app
// no existen en el servidor, por eso no se envían PUT/DELETE para ellas.
export const isServerPost = (id) => id <= 100;
