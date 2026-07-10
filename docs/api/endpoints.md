# API Endpoints

Base URL: `http://localhost:5000/api`

---

## Auth / Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/users/register` | ❌ | Register a new user |
| `POST` | `/users/login` | ❌ | Login, get JWT |
| `GET`  | `/users/profile` | ✅ | Get current user profile |

### POST `/users/register`
```json
{ "name": "Aarav", "email": "aarav@example.com", "password": "Secret123" }
```
Response `201`: `{ "token": "...", "user": { "id", "name", "email" } }`

### POST `/users/login`
```json
{ "email": "aarav@example.com", "password": "Secret123" }
```
Response `200`: `{ "token": "...", "user": { "id", "name", "email" } }`

---

## Conversations

All routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/conversations` | Start a new conversation |
| `POST` | `/conversations/:id/messages` | Send a message |
| `GET`  | `/conversations/:id/messages` | Get all messages |
| `DELETE` | `/conversations/:id` | Delete conversation |

### POST `/conversations/:id/messages`
```json
{ "message": "What mutual funds suit a moderate investor?" }
```
Response `200`: `{ "reply": "...", "conversationId": "..." }`

---

## Reports

All routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/reports` | Generate a report from a conversation |
| `GET`  | `/reports` | List all user reports |
| `GET`  | `/reports/:id` | Get a single report |
| `DELETE` | `/reports/:id` | Delete a report |

---

## Analytics Service

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/analytics/recommendations` | Get fund recommendations |
| `GET`  | `/funds` | List all funds |
| `GET`  | `/funds/:schemeCode` | Get fund details |
| `GET`  | `/health` | Health check |

### POST `/analytics/recommendations`
```json
{ "riskProfile": "moderate", "horizon": "medium", "amount": 10000 }
```
