# Sonora — Music Streaming & AI Song Analysis

Sonora is a full-stack music platform built with React, TypeScript, Node.js, Express, MongoDB/Mongoose, Redis, a recommendation microservice and the Gemini API. It includes a music player, searchable music catalogue, playlists, authentication, song analysis, themes, audio upload/download, and a browser-extension companion.

## 1. Requirements

- Node.js 22 or newer
- npm
- MongoDB Community Server locally **or** a MongoDB Atlas cluster
- Optional: Redis (the app falls back to in-memory caching if Redis is not configured)
- Optional: Cloudinary account for cloud media storage (otherwise uploads are saved locally)
- Optional: Gemini API key for AI song analysis
- Optional: SMTP credentials for real password-reset emails

## 2. Open and run on macOS

1. Extract the Sonora ZIP.
2. Open VS Code → **File → Open Folder** → choose the extracted `sonora-team-project` folder.
3. Open **Terminal → New Terminal** in VS Code.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Create your environment file:

   ```bash
   cp .env.example .env
   ```

6. Open `.env` and set at least:

   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/sonora
   JWT_SECRET=put-a-long-random-secret-here
   ADMIN_EMAILS=your-team-admin-email@example.com
   REDIS_URL=
   RECOMMENDATION_SERVICE_URL=http://127.0.0.1:4001
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   GEMINI_API_KEY=
   ```

   If you use MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. Do not commit `.env` or share database credentials.

7. Start the app:

   ```bash
   npm run dev
   ```

8. Open **http://localhost:3000** in your browser. The Express server hosts the Vite frontend in development and the built frontend in production.

### Useful commands

```bash
npm run dev        # Start Express + Vite and recommendation microservice
npm run build      # Build the React frontend
npm test            # Run unit tests
npm run typecheck  # TypeScript type check
npm run dev:api     # Start only the main Express/Vite API
npm run dev:recommendations # Start only the recommendation microservice
npm start          # Start the server (use NODE_ENV=production after building)
```

### MongoDB Atlas notes

- Create a free cluster.
- Create a database user and password.
- Add your current IP address to Atlas Network Access.
- Copy the Node.js driver connection string into `MONGODB_URI`.
- Replace `<password>` with the database user's password and URL-encode special characters.

If MongoDB is unavailable, Sonora starts with a persistent JSON fallback at `data/sonora-db.json`; the bundled demo catalogue and analyses are preloaded there. This is useful for a quick local demo, but use MongoDB for your database practical/viva.

## 3. Authentication and roles

- Signup and login endpoints issue signed JWTs.
- Passwords are hashed with bcrypt (12 salt rounds); plaintext passwords are never stored.
- The frontend stores the demo JWT in local storage and restores the session using `/api/auth/me`.
- Playlist records are scoped to the signed-in user's email; users cannot edit or delete another user's playlist.
- Users can add songs and update song details after signing in.
- Song deletion and the admin endpoints require the `admin` role.
- To make an account an admin, include its email in `ADMIN_EMAILS` before that account signs up. For an already-created account, set its `role` field to `admin` in the MongoDB `users` collection or local JSON database.
- Sign out removes the token from the browser. JWTs are stateless, so this demo logout does not revoke a copied token server-side.

For production, prefer secure HttpOnly cookies over localStorage, use HTTPS, rotate secrets, and add server-side token revocation.

## 4. API examples

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Server health |
| GET | `/db/status` | Database mode and collection counts |
| POST | `/auth/signup` | Create account |
| POST | `/auth/login` | Sign in and receive JWT |
| GET | `/auth/me` | Current signed-in user (Bearer token) |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password` | Set a new password |
| GET | `/songs?q=term&genre=pop` | Search/filter catalogue |
| POST | `/songs` | Add song (authenticated) |
| PUT/PATCH | `/songs/:id` | Update song (authenticated) |
| DELETE | `/songs/:id` | Delete song (admin) |
| GET | `/playlists` | List current user's playlists |
| POST | `/playlists` | Create playlist (authenticated) |
| PUT | `/playlists/:id` | Update own playlist |
| DELETE | `/playlists/:id` | Delete own playlist |
| GET | `/analyses` | Cached song analyses |
| POST | `/analyses/analyze` | Generate song analysis |
| GET | `/admin/stats` | Admin dashboard statistics (MongoDB aggregation) |
| GET | `/recommendations` | API Gateway → recommendation microservice (Bearer token) |
| POST | `/media/upload` | Multipart upload using Multer; Cloudinary or local storage |

For protected requests, add this header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Download the generated Postman collection from `/api/postman-collection`.

## 5. Back End Engineering-II syllabus coverage

| Course concept | Sonora implementation |
|---|---|
| JavaScript ES modules, npm packages | TypeScript/ES modules and npm scripts/dependencies |
| Node.js runtime, async/await, promises | Express server, async database/API operations |
| Node core modules | `crypto`, `fs`, `path`, `zlib`, `stream`, `events` |
| Buffers and file handling | Multer memory uploads, Cloudinary/local storage, generated ZIP extension and file system storage |
| Streams | Audio proxy pipes upstream audio to the response stream; Cloudinary upload uses a Node readable stream |
| Event-driven programming | `EventEmitter` events for user registration and song creation |
| Express routing and middleware | REST routes, auth middleware, role checks, rate limiting, request logging |
| REST API and CRUD | Song and playlist create/read/update/delete routes |
| HTTP status codes, validation and error handling | 200/201/400/401/403/404/409/429/500/503 responses, request checks and centralized async error middleware |
| Authentication and authorization | bcrypt password hashing, JWT, protected routes, user/admin roles |
| MongoDB and Mongoose | Schemas/models, indexes and aggregation pipelines for users, songs, playlists, analyses and admin statistics |
| React integration | React components, hooks, state, forms and `fetch` API calls |
| Full-stack integration | Vite frontend served through Express, configurable CORS origins, environment variables and protected routes |
| Caching | Optional Redis cache with in-memory fallback for song listing |
| Logging and security basics | Request logs, security headers and rate limits |
| Microservices / API Gateway / service discovery | A separate recommendation service; Express gateway forwards authenticated requests using an environment-based service registry |
| Testing and Git/GitHub | Node test-runner tests, generated Postman collection, Git workflow and GitHub Actions |
| Docker and deployment workflow | Dockerfiles, Docker Compose, GitHub Actions CI and optional Render deploy hook |

### Topics not implemented as separate production components

- **Service architecture:** The recommendation feature is now a separate Express microservice behind the main API Gateway. The rest of the platform remains a modular monolith; it is not split into many independently deployed services.
- **Socket.IO real-time events:** Node's EventEmitter demonstrates server-side events, but it is not a browser real-time transport. Socket.IO is not included.
- **Automated integration test suite:** Basic automated tests cover service discovery and rate limiting. Full end-to-end tests against a live MongoDB instance are not included; use the Postman collection for manual API checks.
- **SQL/JDBC:** This is a MongoDB-based Node.js project, so Java JDBC and SQL transaction topics are not represented.

## 6. Project structure

```text
sonora-team-project/
├── server.ts                 # Express entry point and API routes
├── server/
│   ├── db.ts                 # Mongoose models + local JSON fallback
│   ├── seed.ts               # Demo songs and analyses
│   ├── cache.ts              # Redis/in-memory cache
│   ├── events.ts             # Node EventEmitter domain events
│   ├── rateLimit.ts          # API rate limiter
│   ├── mediaUpload.ts        # Multer + Cloudinary/local uploads
│   ├── serviceDiscovery.ts   # Environment-based service registry
│   ├── geminiAnalyzer.ts     # Gemini song analysis logic
│   └── extensionBuilder.ts   # Downloadable browser extension
├── src/
│   ├── App.tsx               # Main React application
│   ├── components/           # UI components and modals
│   ├── hooks/                # React hooks
│   ├── lib/                  # Audio engine, themes and helpers
│   └── types/                # TypeScript models
├── services/
│   └── recommendation/       # Separate recommendation microservice
├── data/                     # Local fallback database and uploads
├── public/                   # PWA assets
├── Dockerfile
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## 7. Docker quick start

1. Copy `.env.example` to `.env`.
2. Set `JWT_SECRET` and optionally `GEMINI_API_KEY`.
3. Run:

   ```bash
   docker compose up --build
   ```

4. Open http://localhost:3000.

Docker Compose starts Sonora, MongoDB, Redis and the recommendation microservice. Data is stored in named Docker volumes.

## 8. Git and GitHub workflow

```bash
git init
git add .
git commit -m "Initial Sonora project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

GitHub Actions runs the unit tests and frontend build on pushes and pull requests. To enable the optional Render deployment hook, add a repository secret named `RENDER_DEPLOY_HOOK_URL`.

## 9. Important project notes

- Audio catalogue previews and third-party metadata depend on their respective providers and network access.
- Gemini analysis requires a valid `GEMINI_API_KEY`.
- Real password-reset emails require SMTP configuration. In development, a reset-link preview is displayed in the app; production mode refuses to expose preview reset links.
- Queue state, theme preferences and the catalogue-level `isLiked` flag are currently shared workspace data rather than per-account collections. User playlists are account-scoped. If per-user likes, listening history, queues and preferences are required, add userId-linked collections before production.
- Audio previews and third-party metadata are provided by external catalogue services; this project is not a licensed full-length music hosting service.
- This is an academic/demo project foundation, not a production-hardened commercial streaming service.
