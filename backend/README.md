# User Management REST API (Node.js + Express + SQLite)

## Overview
Simple RESTful API for managing users (suitable for connecting to a React dashboard).

Tech stack:
- Node.js + Express
- Sequelize ORM with SQLite (file `database.sqlite` by default)
- Joi for input validation
- CORS enabled

## Setup
1. Clone the repo.
2. Copy `.env.example` to `.env` and adjust if needed.
3. Install dependencies:
```
npm install
```
4. Run in development:
```
npm run dev
```
The server will run on `http://localhost:4000` by default.

## API Endpoints
- `GET /api/users` - Returns all users.
- `GET /api/users/:id` - Returns a single user by ID.
- `POST /api/users` - Creates a new user.
- `PUT /api/users/:id` - Updates a user.
- `DELETE /api/users/:id` - Deletes a user.

Example `curl` request to create a user:
```bash
curl -X POST http://localhost:4000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Alice",
    "email":"alice@example.com",
    "phone":"1234567890",
    "company":{"name":"Acme Co"},
    "address":{"city":"Metropolis","zipcode":"12345","geo":{"lat":"12.34","lng":"56.78"}}
  }'
```

## Notes
- Validation errors return `400 Bad Request`.
- Non-existent resources return `404 Not Found`.
- The project uses Sequelize `sync()` to create the table automatically. For production, consider migrations.
