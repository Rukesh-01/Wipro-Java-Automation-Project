<<<<<<< HEAD
# Wipro-Java-Automation-Project
=======
# ShopTest Pro (Phase 1)

## Architecture
React (5173) --Axios/JSON--> Spring Boot (8080) --later--> Java test suites
                                                  (SauceDemo, DummyJSON, Android app: independent systems)

## Folders
- frontend/src: components, pages, services/api.js, hooks, App.jsx
- backend/src/main: Java code and application.properties
- reports, screenshots, logs, .github/workflows: empty until later phases

## Install first
Node.js 20 LTS, JDK 17, Maven 3.9+. Check: `node -v`, `java -version`, `mvn -v`

## Run (two terminals, from ShopTest-Pro)
Terminal 1:

    cd backend
    mvn spring-boot:run

Terminal 2:

    cd frontend
    npm install
    npm run dev

## Expected output
- http://localhost:8080/api/system/status returns JSON with "status":"UP"
- http://localhost:5173 shows a navy sidebar, a green "Backend connected" badge,
  zero statistics and "No execution yet"
- Stop the backend and click Refresh: the badge turns red

## Setup from scratch (already done in this zip)
    npm create vite@5 frontend -- --template react
    cd frontend
    npm install react-router-dom@6 axios recharts@2 lucide-react@0.468.0
    npm install -D tailwindcss@3.4.17 postcss autoprefixer
    npx tailwindcss init -p
Then set `content` in tailwind.config.js and add the three @tailwind lines to src/index.css.

## Different backend address
Copy frontend/.env.example to frontend/.env, edit it, restart Vite.

## How it works
useBackendStatus calls getSystemStatus (Axios). SystemController answers with JSON.
CORS allows the React address to read that answer.

## Not in Phase 1
Dashboard, test, execution and report APIs, and all automation. Run buttons stay disabled until then.
>>>>>>> d4bba92 (Initial commit)
