// src/server.ts — adapted for Vercel (Node.js) deployment
// Original Cloudflare Workers wrapper logic removed; 
// error handling is preserved via src/start.ts middleware.
// TanStack Start's Vercel preset handles request/response lifecycle.
export { startInstance as default } from "./start";
