# User Directory — Angular 20 + PrimeNG

A small user-management app that consumes a REST API: list, search, sort, paginate, create and delete users, with validated forms and loading/error states.

**🔗 Live demo:** https://david5gat.github.io/Prueba-it-healt/

![Screenshot](docs/screenshot.jpg)

## Features

- **Users table** (PrimeNG `p-table`) with sorting, pagination and selectable page size
- **Instant search** by name, email, city or exact ID (Angular **signals** + `computed`)
- **Create user** in a modal with a **reactive form**: required fields, email and phone validation, inline error messages
- **Delete user** from the table
- **Loading spinner and error state** with a retry button
- **Lazy-loaded** page component to keep the initial bundle small
- **Unit tests** for the service, the component and the form (`HttpTestingController`)
- **CI/CD:** GitHub Actions runs the tests and deploys to GitHub Pages on every push

## Tech stack

| Area | Tools |
|---|---|
| Framework | Angular 20 (standalone components, signals, new control flow `@if`) |
| UI | PrimeNG 20 (Aura theme), PrimeIcons, SweetAlert2 |
| HTTP | `HttpClient` + RxJS against [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) |
| Testing | Jasmine + Karma |
| Deploy | GitHub Actions → GitHub Pages (static prerender) |

> JSONPlaceholder is a fake API: it accepts `POST` requests and returns the created user, but does not store it. New users are kept in the app state until you reload the page.

## Project structure

```
src/app/
├── features/
│   ├── component/usuario/   # Page: table, search, delete
│   └── dialog/form/         # Modal with the reactive "add user" form
├── interfaces/              # TypeScript models
└── services/usuario.ts      # API calls
```

## Run locally

```bash
npm install
npm start          # http://localhost:4200
npm test           # unit tests
npm run build      # production build in dist/
```

## Author

**David** — Frontend developer (Angular · TypeScript), Bogotá, Colombia · Open to remote work
GitHub: [@david5gat](https://github.com/david5gat)
