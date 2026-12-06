# N5 - REST-style API

## Student Information

- **Name:** Daniel Eidderf P. Manaois
- **Section:** IV-BSIT-A
- **Course:** ELEC 3 - Node.js Programming
- **Activity:** N5 - REST-style API

## Description

This project demonstrates a simple Student REST API using the built-in HTTP module of Node.js. It supports retrieving, adding, updating, and deleting student records using HTTP methods.

Student records are stored in an array, and all API responses are returned in JSON format. No database or external npm packages are required.

## Technologies Used

- Node.js
- JavaScript
- HTTP Module
- JSON
- Postman
- Visual Studio Code

## How to Run

Run the following command from the repository root:

```bash
node set2/n5-api/index.js
```

Base URL:

```text
http://127.0.0.1:8000
```

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/students | Retrieve all students | 200 OK |
| GET | /api/students/:id | Retrieve a specific student | 200 OK |
| POST | /api/students | Add a new student | 201 Created |
| PUT | /api/students/:id | Update an existing student | 200 OK |
| DELETE | /api/students/:id | Delete a student | 200 OK |

## Sample Request Body

For POST and PUT requests, select Body, raw, and JSON in Postman.

```json
{
    "name": "Matt Zacarias",
    "course": "BSIT"
}
```

## Error Handling

- **400 Bad Request:** Invalid JSON or missing required fields.
- **404 Not Found:** Student or endpoint does not exist.
- **500 Internal Server Error:** Unexpected server error.

## API Testing Screenshots

### GET - All Students

![GET All Students](screenshots/01-get-all.png)

### GET - Single Student

![GET Single Student](screenshots/02-get-one.png)

### POST - Add Student

![POST Student](screenshots/03-post-student.png)

### PUT - Update Student

![PUT Student](screenshots/04-put-student.png)

### DELETE - Remove Student

![DELETE Student](screenshots/05-delete-student.png)

### GET - Student Not Found

![Student Not Found](screenshots/06-not-found.png)

## Notes

The API uses in-memory storage. All changes made during testing are reset when the server restarts.

## Learning References

- [Traversy Media - Node.js Crash Course](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [Postman Documentation](https://learning.postman.com/)

---

Daniel Eidderf P. Manaois | IV-BSIT-A | ELEC 3