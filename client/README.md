This folder will contain the React (JavaScript) client for the hospitalM backend.

Run these commands to create and start the client:

npx create-react-app client --template cra-template-pwa
cd client
npm start

Replace the default app with the provided components and configure proxy in package.json to point to the backend API at http://localhost:5000 (or whichever port ASP.NET runs on).