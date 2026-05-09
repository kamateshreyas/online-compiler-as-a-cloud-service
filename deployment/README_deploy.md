Render deployment guide (manual steps):

1. Create a new Render "Web Service" for the Controller:
   - Connect your GitHub repo or upload files.
   - Build Command: npm install && npm run build || true
   - Start Command: node controller-tier/server.js
   - Port: 5000

2. Create two more Web Services for Compiler Servers:
   - Start Command: node compilation-tier/compilerServer1.js (port 6001)
   - Start Command: node compilation-tier/compilerServer2.js (port 6002)

3. IMPORTANT: On Render you can't bind to custom ports easily. Instead, run compiler servers as background processes or combine into one service exposing endpoints.
   For secure sandboxing consider using Docker + isolated containers.

4. Database:
   - Use Render managed PostgreSQL or an external MySQL instance.
   - Update controller-tier/db.js with DB credentials.

5. Notes on security:
   - Never run arbitrary user-submitted code on an unisolated host.
   - For production use, implement OS-level sandboxing (Docker, gVisor), time/resource limits, and input validation.
