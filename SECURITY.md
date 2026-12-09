# Security Policy

## Supported Versions

Only the latest `main` branch of DineSync is actively supported with security updates.

## Reporting a Vulnerability

Please report security vulnerabilities responsibly by contacting the repository maintainers directly rather than opening a public issue.

## Security Practices

- Never commit `.env` files or production Razorpay/JWT secrets.
- Always verify Razorpay payment and webhook signatures using HMAC SHA-256.
- Keep RBAC middleware (`protect`, `adminOnly`, `chefOnly`, `waiterOnly`) enforced on all staff endpoints.
