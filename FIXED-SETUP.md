# Sonora — corrected setup

This copy fixes two installation/startup issues found in the supplied project:

1. Removes the unavailable `@types/express-async-errors` package from `devDependencies`. The runtime package `express-async-errors` remains installed.
2. Changes the `jsonwebtoken` import in `server.ts` to a CommonJS-compatible default import and calls `jwt.sign` / `jwt.verify`.

## Run on macOS

Requirements: Node.js 22 or newer and npm.

1. Extract this ZIP.
2. Open the extracted `sonora-team-project` folder in VS Code.
3. In Terminal, run:

   ```bash
   npm install
   ```

4. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

5. Open `.env` and set a private `JWT_SECRET` (at least 32 random characters). Configure MongoDB/Redis/Cloudinary/Gemini only if you want those integrations; consult `.env.example` and `README.md`.
6. Start both services:

   ```bash
   npm run dev
   ```

7. Open <http://localhost:3000>.

The recommendation service is configured to listen on port 4001.

## Important

Do not run `npm audit fix --force` as a routine installation step; it can introduce breaking dependency upgrades. The original project ZIP did not include a lockfile, so `npm install` resolves package versions from the version ranges in `package.json`.
