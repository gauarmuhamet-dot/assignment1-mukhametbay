# Assignment 1 - Movies REST API

## Student Information

- Full name: Mukhametbay Gauhar
- Group: SE-2535
- Last digit of Student ID: 2
- Variant: 2 - Movies
- Course: Web Technologies 2 (Back End)

## Project Description

This project is a REST-style Movies API built with pure Node.js without Express or any other framework.

The API supports CRUD operations, genre filtering, input validation, error handling, request logging and persistent JSON file storage.

## Technologies

- Node.js
- npm
- HTTP module
- fs/promises
- Crypto module
- CommonJS modules
- Postman
- Git and GitHub

## Installation and Running

Requirements: Node.js LTS version 22 or newer.

Install the project:

```bash
npm install
```

Start the server:

```bash
npm start
```

Start in development mode:

```bash
npm run dev
```

On Windows PowerShell, use npm.cmd if npm.ps1 is blocked.

The default server address is:

http://localhost:3000

The port can also be configured using the PORT environment variable.

## Project Structure

```text
assignment1-mukhametbay/
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
├── data/
│   └── movies.json
├── postman/
│   └── assignment1.postman_collection.json
├── package.json
├── .gitignore
└── README.md
```

## Movie Fields

| Field | Type | Requirements |
|---|---|---|
| title | string | Required, non-empty |
| genre | string | Required, non-empty |
| year | integer | 1888 to current year |
| rating | number | Between 0 and 10 |
| id | string | Automatically generated UUID |
| createdAt | string | Automatically generated ISO date |
| updatedAt | string | Automatically updated ISO date |

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | / | API information | 200 |
| GET | /api/movies | Get all movies | 200 |
| GET | /api/movies/:id | Get a movie by ID | 200 |
| POST | /api/movies | Create a movie | 201 |
| PUT | /api/movies/:id | Replace a movie | 200 |
| PATCH | /api/movies/:id | Partially update a movie | 200 |
| DELETE | /api/movies/:id | Delete a movie | 204 |
| GET | /api/movies?genre=Romance | Filter movies | 200 |

## cURL Examples

Run these examples in Bash or Git Bash.
Replace MOVIE_ID with the ID returned by the POST request.

### GET API Information

```bash
curl http://localhost:3000/
```

### GET All Movies

```bash
curl http://localhost:3000/api/movies
```

### POST Create Movie

```bash
curl -X POST http://localhost:3000/api/movies -H "Content-Type: application/json" -d '{"title":"Avatar","genre":"Fantasy","year":2009,"rating":8}'
```

### GET Movie by ID

```bash
curl http://localhost:3000/api/movies/MOVIE_ID
```

### PUT Replace Movie

```bash
curl -X PUT http://localhost:3000/api/movies/MOVIE_ID -H "Content-Type: application/json" -d '{"title":"Avatar","genre":"Adventure","year":2009,"rating":8.5}'
```

### PATCH Update Movie

```bash
curl -X PATCH http://localhost:3000/api/movies/MOVIE_ID -H "Content-Type: application/json" -d '{"rating":9}'
```

### DELETE Movie

```bash
curl -X DELETE http://localhost:3000/api/movies/MOVIE_ID
```

### Filter by Genre

```bash
curl "http://localhost:3000/api/movies?genre=Romance"
```

Filtering uses case-insensitive exact matching.

## HTTP Status Codes

| Status | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 500 | Internal Server Error |

## Data Persistence

Movie records are stored in data/movies.json.

The project uses fs/promises and async/await for asynchronous file operations. If the data file does not exist, it is automatically created when the storage is accessed.

The submitted data file contains five sample movies. Data remains available after restarting the server.

## Testing

The API was manually tested using Postman.

The Postman collection contains 12 requests:

- Seven main API endpoints
- Genre filtering
- Invalid JSON
- Validation error
- Movie not found
- Method not allowed

The collection is available in:

postman/assignment1.postman_collection.json

## AI Usage Statement

ChatGPT was used to assist with understanding the assignment, planning the project structure, generating and explaining code, preparing the Postman collection and writing documentation.

The project was implemented in VS Code and manually tested using Postman.
