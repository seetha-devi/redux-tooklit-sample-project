# Redux Toolkit People Directory

A small React + Vite example that demonstrates Redux Toolkit with a searchable, paginated team directory.

## Run locally

```sh
npm install
npm run dev
```

The app loads sample team members from JSONPlaceholder. The `users` Redux slice manages the request lifecycle (`idle`, `loading`, `succeeded`, and `failed`), including retry handling. Search and pagination are handled in the directory UI.

## Redux structure

- `src/app/store.js` configures the Redux store.
- `src/features/users/usersSlice.js` defines the users state and async request.
- `src/main.jsx` provides the store to React through React Redux.
