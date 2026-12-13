# PlaceholderHub · React + JSONPlaceholder

Aplicación web en React que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Funcionalidades

- **Inicio**: presentación y accesos a Usuarios y Publicaciones.
- **Usuarios** (`GET /users`): nombre, correo y empresa, con buscador y botón para ver las publicaciones de cada usuario.
- **Publicaciones** (`GET /posts`): listado con búsqueda y paginación, y CRUD completo:
  - Crear (`POST /posts`)
  - Editar (`PUT /posts/:id`)
  - Eliminar (`DELETE /posts/:id`) con confirmación
  - Formularios validados (sin campos vacíos, longitudes mínimas y máximas)
- **Detalle por usuario** (`GET /users/:id` y `GET /posts?userId=:id`): perfil y publicaciones filtradas, con mensaje amigable si no hay publicaciones.
- Notificaciones al crear, editar y eliminar; estados de carga, error y "sin datos".

> JSONPlaceholder simula las escrituras: responde como si guardara los cambios, pero no los persiste. La app refleja los cambios en su estado local.

## Tecnologías

- React 19 + Vite
- React Router (`react-router-dom`)
- Hooks: `useState`, `useEffect`, `useMemo`, `useRef`, `useContext` y un hook propio `useFetch`
- Fetch API

## Estructura

```
src/
├── api/jsonplaceholder.js       # Llamadas a la API (GET, POST, PUT, DELETE)
├── hooks/useFetch.js            # Hook reutilizable de carga de datos
├── context/NotificationContext.jsx  # Notificaciones (toasts)
├── components/                  # Navbar, Layout, PostCard, PostForm, UserCard, Loader...
├── pages/                       # Home, Users, Posts, UserDetail, NotFound
├── App.jsx                      # Rutas
└── main.jsx
```

## Ejecutar en local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Despliegue

Incluye `vercel.json` y `public/_redirects` para que las rutas funcionen al recargar en Vercel o Netlify.

- **Producción**: _(pega aquí el enlace)_
- **Repositorio**: https://github.com/SukeLemus/jsonplaceholder-react
