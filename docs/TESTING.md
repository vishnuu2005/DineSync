# Testing Guide

## Server Unit Tests (Fast, No Database Required)
```bash
npm --prefix server test -- test/validators.test.js test/currency.test.js test/asyncHandler.test.js
```
Or using the dedicated unit script:
```bash
npm run test:unit
```

## Full Integration Suite
```bash
npm test
```
Boots the DineSync Express server and executes end-to-end API, payment HMAC, and RBAC tests in `server/test/dinesync.test.js`.

## Client Lint & Production Build
```bash
npm --prefix client run lint
npm --prefix client run build
```
