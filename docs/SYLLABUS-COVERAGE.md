# Sonora — Back End Engineering-II Syllabus Mapping

| Syllabus topic | Project implementation | Status |
|---|---|---|
| JavaScript, HTML, CSS, ES modules, npm | React/TypeScript UI, ES module imports, npm scripts and dependencies | Implemented |
| Node.js core modules | `crypto`, `fs`, `path`, `zlib`, `stream`, `events` | Implemented |
| Async programming and event loop | async/await, Promises, fetch, asynchronous Mongoose/Redis operations | Implemented |
| Express REST APIs, middleware, CRUD, validation | Express routes, middleware, status codes, request validation and centralized async error handling | Implemented |
| MongoDB/Mongoose schemas and models | User, Song, Playlist, Queue, Analysis, Preferences and PasswordReset models | Implemented |
| MongoDB indexing and aggregation | Text/compound/unique indexes and aggregation pipelines for admin statistics | Implemented |
| React and React–Express integration | React hooks/components/forms calling Express APIs; Vite hosted by Express | Implemented |
| CORS, environment variables, protected routes | Configurable CORS, `.env`, JWT middleware, authenticated and admin-only routes | Implemented |
| JWT, bcrypt, roles | JWT sign/verify, bcrypt password hashes, user/admin authorization | Implemented |
| Multer and Cloudinary | Multer memory upload; Cloudinary cloud storage with local disk fallback | Implemented |
| Redis | Optional Redis cache for song listings with in-memory fallback | Implemented |
| Microservices, API Gateway, service discovery | Separate recommendation service; main Express app acts as gateway; URL resolved from environment registry | Implemented in a small academic example |
| Logging | Request/response timing logs and domain event logs | Implemented |
| Docker and Docker Compose | Main app, MongoDB, Redis and recommendation-service containers | Implemented |
| Git/GitHub and CI/CD | Git workflow instructions, GitHub Actions build/test and optional Render deploy hook | Configured; live deployment needs a service and secret |
| Testing | Node test-runner unit tests and generated Postman collection | Basic tests; no full MongoDB end-to-end suite |

## Known scope limits

- The recommendation feature is a separate microservice; the rest of the platform remains a modular monolith.
- `EventEmitter` is used for internal server-side events. Socket.IO/browser real-time updates are not included.
- Queue state, theme preferences and the catalogue-level `isLiked` flag remain shared workspace data; playlists are scoped to the signed-in user.
- Full end-to-end testing against a live MongoDB instance is not included.
- SQL/JDBC is not represented because this project uses Node.js and MongoDB.
- Live cloud deployment is not performed automatically until the team configures its hosting service and GitHub secret.
