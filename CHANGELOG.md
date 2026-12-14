# Changelog

## [Unreleased]

### Security
- Enforce production CORS `allowedOrigins` allowlist and add HTTP security headers middleware.
- Add sliding-window in-memory rate limiter middleware with unit tests.
- Harden auth login/register against non-string NoSQL payloads and enforce email/password rules.
- Escape regex special characters in category duplicate checks and validate MongoDB ObjectIds across controllers.

### Performance
- Add compound MongoDB indexes on `Order`, `Product`, `Table`, `PaymentTransaction`, `AuditLog`, and `User`.
- Use `.lean()` on read-only category, floor, and settings queries.
- Configure Vite vendor chunk splitting and debounce customer menu search queries.

### Reliability & Testing
- Report live Mongoose connection state and uptime in `/api/health`.
- Add global React `ErrorBoundary` and memoize `CartContext` / page `useEffect` hooks.
- Add standalone unit test suites for order GST math, HMAC verification, RBAC guards, JWT signing, rate limiting, and invoice formatting.

### Accessibility & Documentation
- Add explicit `type="button"` and ARIA labels across modal, navigation, KDS, and cart controls.
- Add `docs/API.md`, `docs/ARCHITECTURE.md`, `docs/TESTING.md`, `docs/DEPLOYMENT.md`, Docker healthchecks, and CI server unit test jobs.
