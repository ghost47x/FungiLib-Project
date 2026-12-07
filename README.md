# FungiLib

A collaborative university project exploring digital cataloging and management of fungal specimens through a full-stack web application.

The original project proposal aimed to digitize the paper-based herbarium maintained by the Mycology Laboratory at the Faculty of Exact and Natural Sciences (FACEN–UNA), making scientific specimen information easier to preserve, search and access. Mobile field collection, offline synchronization and GPS capture were proposed goals and are not claimed as implemented here.

FungiLib combines a searchable React specimen catalog with an Express REST API and Firebase-backed storage. The project is a completed academic prototype, not a production service.

**[Live portfolio demo](https://ghost47x.github.io/FungiLib-Project/)** · [Demo source and documentation](https://github.com/ghost47x/FungiLib-Project/tree/portfolio/documentation)

The `main` branch preserves the original academic application; the separate `portfolio/documentation` branch contains post-project demo improvements. `gh-pages` contains the static deployment.

## Features (original academic application)

- Browse a specimen catalog and search by common or scientific name.
- Display specimen photographs and taxonomy information.
- Retrieve, create, update, and delete specimen records through REST API endpoints.
- Store structured specimen metadata in Firestore and support image uploads through Firebase Storage.
- Document the database schema and maintain sample data for academic development.

The original frontend displays up to 12 matching specimens. Create, update, and delete operations are provided by the backend API; they are not presented here as completed frontend workflows.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | Cloud Firestore |
| Image storage | Firebase Storage |
| Upload handling | Multer |
| Collaboration | Git and GitHub |

## Architecture

```mermaid
flowchart LR
    A["React frontend"] -->|HTTP / JSON| B["Express REST API"]
    B --> C["Cloud Firestore"]
    B --> D["Firebase Storage"]
```

During local development, Vite proxies requests under `/api` to the backend at port 4000.

## Repository structure

```text
frontend/     React application, pages and UI components
backend/      Express server, routes, controllers and Firebase configuration
database/     Schema documentation and seed data
docs/         Project documentation and sample image references
```

See the [Firestore schema](database/schema/firestore_schema.md) for specimen identification, taxonomy, ecology, collection details and laboratory metadata.

## API reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/fungi | List specimens |
| GET | /api/fungi/:id | Retrieve one specimen |
| POST | /api/fungi | Create a specimen |
| PATCH | /api/fungi/:id | Update a specimen |
| DELETE | /api/fungi/:id | Delete a specimen |

The create and update routes accept an optional image upload field named `images` (up to five files). The controller expects structured specimen metadata; the Firestore schema documents the expected record shape.

**Security notice:** This is an academic prototype. Authentication middleware exists but is not currently enforced by the specimen routes. Do not expose the backend to the public internet or connect it to a shared or production database without authorization checks and upload restrictions.

## Portfolio demo (no Firebase required)

**[Open the live demo](https://ghost47x.github.io/FungiLib-Project/)** — hosted on GitHub Pages using a static production build. No account or Firebase credentials are required.

The portfolio branch includes an optional read-only demo using eight fictional specimen records with common and scientific names. It does not contact the original database or display laboratory images. The post-project demo includes common/scientific name filters, alphabetical sorting, result counts, reset controls, expandable record details and generic mushroom illustrations (not species-identification images). The original API-based interface is retained for normal mode. Mobile collection, authentication enforcement and editing workflows are not implemented by this demo.

```bash
git clone --branch portfolio/documentation https://github.com/ghost47x/FungiLib-Project.git FungiLib-portfolio
cd FungiLib-portfolio/frontend
npm ci
npm run dev -- --mode demo
```

Open the URL printed by Vite. A banner identifies the demo and its fictional records. A standard frontend launch without `--mode demo` retains the original API-based behavior.

To build a static demo bundle: `npm run build -- --mode demo`.

## Local development

These instructions are based on the repository configuration and have not yet been verified with a fresh installation.

Use Node.js 22.12+ or a newer supported LTS release, npm, and a separate Firebase project that you own or have permission to use. Never commit Firebase service-account credentials.

1. Clone the repository:

   ```bash
   git clone https://github.com/ghost47x/FungiLib-Project.git
   cd FungiLib-Project
   ```

2. In the backend directory, install dependencies and create a local `.env` using the supplied `.env.example` as a guide. Set the service-account path and storage bucket for your own development project. Use port 4000 to match the frontend proxy. The backend imports `uuid`, which is not currently declared as a direct dependency; this must be checked during installation.

   ```bash
   cd backend
   npm ci
   npm run dev
   ```

3. In a separate terminal, from the repository root:

   ```bash
   cd frontend
   npm ci
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

Do not reuse the original team's Firebase credentials or modify their data without permission. The supplied academic images are not granted a new redistribution license by this README.

## Team and contributions

This application was developed collaboratively. Git history identifies contributions from the following accounts:

- [ghost47x (Jonathan Molina)](https://github.com/ghost47x)
- [getosito](https://github.com/getosito)
- [Saturnalli](https://github.com/Saturnalli)

### Jonathan's individual contributions

Based on the recorded commits:

- Established the initial project structure and configured the Express backend.
- Created initial REST API routes and specimen controllers.
- Configured Firebase Admin and contributed authentication middleware and upload utilities.
- Set up the React/Vite frontend and implemented its initial API integration, including loading and error states.

Other contributors developed and refined the specimen data model, interface, documentation and related functionality. These descriptions are not intended to assign exclusive ownership or quantify individual effort.

[Full commit history](https://github.com/ghost47x/FungiLib-Project/commits/main/)

## Project status

Completed academic collaboration. Portfolio documentation and a credential-free demonstration mode are maintained separately from the original submission. The initial portfolio demo was launched locally and basic search was verified by Jonathan. The enhanced demo was launched locally, built successfully, and deployed to GitHub Pages. Jonathan confirmed that the public site opens. Full feature-by-feature testing has not yet been recorded. Dependency review, authorization hardening and automated testing remain possible future improvements.


<img width="1266" height="878" alt="fungilib-demo" src="https://github.com/user-attachments/assets/c9ce45ac-e365-4fb6-a60b-02e93ea8ca62" />
