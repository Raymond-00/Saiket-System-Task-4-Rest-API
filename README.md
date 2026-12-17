# User API (Task 4): Basic REST API

A REST API for managing users, built with Node.js and Express for the Saiket Systems Full Stack Development internship. Data is stored in memory, so it resets whenever the server restarts. Task 5 adds a database.

## Tech stack
Node.js, Express. Tested with Postman.

## Run it
```
npm install
node index.js
```
The server runs on http://localhost:3000.

## Endpoints

| Method | Path | Body | Success | Errors |
|--------|------|------|---------|--------|
| GET | `/` | none | 200, status message | none |
| GET | `/users` | none | 200, array of users | none |
| GET | `/users/:id` | none | 200, one user | 404 user not found |
| POST | `/users` | `{ name, email, age }` | 201, created user | 400 missing field |
| PUT | `/users/:id` | any of `name`, `email`, `age` | 200, updated user | 404 user not found |
| DELETE | `/users/:id` | none | 204, no content | 404 user not found |

## Testing
Every endpoint was tested in Postman. Import `[task-4-collection-file].json` from this repo to repeat the tests.

## Limitations
- Storage is in memory only, so there is no persistence.
- Only required fields are checked. The email format is not validated.
- No authentication.

## Author
[Your name]
