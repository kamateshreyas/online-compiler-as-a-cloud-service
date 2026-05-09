# Online Compiler as a Cloud Service
Professional version packaged for:
Team: Shreyas K – USN: 2AG23CS109
Guide: Prof. ___________
Title style: OPTION A

## What's inside
- controller-tier/: Node.js backend (controller, scheduler, auth)
- compilation-tier/: Two compiler server scripts that execute code
- ui-tier/: Simple frontend HTML/CSS/JS
- sql/: database schema
- deployment/: Dockerfile and render service file + instructions
- docs/: project report, PPT (markdown), demo script, viva Q&A

## How to run locally
1. Install Node.js, MySQL, GCC/G++ and JDK (for Java)
2. Create MySQL database and tables using `sql/schema.sql`
3. `npm install`
4. Start controller: `node controller-tier/server.js`
5. Start compiler servers: `node compilation-tier/compilerServer1.js` and `node compilation-tier/compilerServer2.js`
6. Open `ui-tier/index.html` in browser


./run.sh

See `deployment/README_deploy.md` for Render deployment steps.
