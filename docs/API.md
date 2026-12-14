# DineSync API Reference

## Base URL
- Local Development: `http://localhost:5000/api`
- Health Check: `GET /api/health`

## Public Customer Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/public/tables/:token` | Resolve table metadata from QR token |
| GET | `/api/public/menu` | Fetch active menu items |
| GET | `/api/public/menu/categories` | Fetch active menu categories |
| POST | `/api/public/orders` | Create passwordless table order |
| GET | `/api/public/orders/:publicAccessToken` | Track order by unguessable token |
| GET | `/api/public/orders/:publicAccessToken/receipt` | Fetch GST tax invoice data |
| POST | `/api/public/orders/:id/payment` | Initiate Razorpay order in paise |
| POST | `/api/public/payments/verify` | Verify HMAC SHA-256 payment signature |

## Staff & Admin Endpoints
- `POST /api/auth/login` — Staff & customer login (HTTP-only cookie + JWT)
- `PUT /api/orders/:id/status` — Advance KDS / Waiter order status
- `GET /api/admin/dashboard` — Admin KPI metrics
- `GET /api/admin/payments` — Payment ledger
- `POST /api/admin/payments/:id/refund` — Process Razorpay refund
- `GET /api/admin/audit-logs` — Immutable admin audit trail

## Webhooks & Real-Time Socket.IO Events

### Razorpay Webhook
- `POST /api/webhooks/razorpay` — Verifies `x-razorpay-signature` using raw request body HMAC SHA-256.

### Socket.IO Events
- `joinOrder(orderId)` — Joins room `order_<orderId>` for live customer tracking.
- `newOrder` — Emitted to KDS when payment is verified.
- `orderStatusUpdated` — Emitted on kitchen/waiter state transitions.
- `tableUpdated` — Emitted on occupancy changes or table resets.
