# DineSync System Architecture

## Overview
DineSync uses a unified Node.js/Express backend (`server/`) and a React 19 + Vite + Tailwind CSS v4 frontend (`client/`).

## Backend Layers
- **Entry (`server/server.js`):** Configures CORS, security headers, cookie/JSON parsing (with `req.rawBody` capture for webhook HMAC verification), REST routes, Socket.IO, and SPA static serving.
- **Middleware (`server/middleware/`):** JWT extraction (`protect`), RBAC guards (`adminOnly`, `chefOnly`, `waiterOnly`, `staffOnly`), security headers, and rate limiting.
- **Controllers & Services:** Server-authoritative pricing, integer-paise Razorpay integration, and sequential GST invoice generation.
- **Persistence (`server/config/db.js`):** Connects to `MONGO_URI` with automatic failover to persistent local WiredTiger storage (`mongodb-memory-server`).

## Frontend Layers
- **Contexts:** `AuthContext` (staff/customer sessions) and `CartContext` (QR table lock + cart state).
- **Portals:** Customer QR Menu, Chef KDS, Waiter Dispatch, and Admin Hub.
