# Student Records REST API
Node.js, Express and MongoDB (Mongoose).

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGO_URI` (local or Atlas).
3. `npm start`

## API
| Method | Route | Description |
|---|---|---|
| POST | /students | Add a student (201) |
| GET | /students?minAge=20 | List students, `minAge` optional |
| GET | /students/:id | Get one student |
| PUT | /students/:id | Update fields |
| DELETE | /students/:id | Delete a student |

Sample body:
```json
{ "name": "Asha", "email": "asha@example.com", "age": 21, "course": "BCA" }
```
Errors: 400 (invalid ID, invalid data, duplicate email), 404 (not found).
