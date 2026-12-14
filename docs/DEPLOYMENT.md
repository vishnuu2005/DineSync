# Deployment Guide

## Option 1: Docker Compose
```bash
docker compose up --build -d
```
Exposes the unified SPA + API on port `5000` with a healthy MongoDB 7 container.

## Option 2: Render Blueprint (`render.yaml`)
1. Connect the repository in Render.
2. Supply `MONGO_URI`, `JWT_SECRET`, `SESSION_SECRET`, and Razorpay keys.
3. Render runs `npm run install:all && npm run build` and starts `npm start`.

## Production Checklist
- Set `NODE_ENV=production` and a strong `JWT_SECRET`.
- Configure `APP_BASE_URL` to your production HTTPS origin for strict CORS enforcement.
- Switch `PAYMENT_MODE=live` only with live Razorpay credentials and webhook secret.
