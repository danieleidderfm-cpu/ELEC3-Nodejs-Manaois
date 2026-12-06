
# ELEC 3 - Node.js Programming

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

## Student Information

- **Name:** Daniel Eidderf P. Manaois
- **Section:** IV-BSIT-A
- **Course:** ELEC 3 - Node.js Programming

## Overview

This repository contains my self-paced learning activities
for ELEC 3 - Node.js Programming.

The activities demonstrate package management, modular
programming, file handling, HTTP servers, REST APIs,
and middleware.

## Set 1 - Node.js Fundamentals

| Activity | Description | Folder |
|---|---|---|
| N1 - Project Setup and Package Management | Initialize a Node.js project, install npm packages, and configure npm scripts. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-1/set1/n1-setup/) |
| N2 - Modular Calculator | Perform mathematical operations using custom modules and command-line arguments. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-1/set1/n2-calculator/) |
| N3 - File Manager with fs and path | Create, read, update, delete, and list text files using built-in Node.js modules. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-1/set1/n3-file-manager/) |

## Set 2 - Node.js Server and API Development

| Activity | Description | Folder |
|---|---|---|
| N4 - Basic HTTP Server | Create an HTTP server with Home, About, Contact, and 404 pages using the built-in HTTP module. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-2/set2/n4-server/) |
| N5 - REST-style API | Implement student CRUD operations using HTTP methods, JSON responses, and appropriate status codes. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-2/set2/n5-api/) |
| N6 - Middleware and API Testing | Implement request logging and JSON middleware, and test API endpoints using Postman. | [View Activity](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/tree/set-2/set2/n6-middleware/) |

## Prerequisites

- Node.js
- npm
- Visual Studio Code
- Git
- Postman

## Getting Started

Clone the repository:

```bash
git clone https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois.git
cd ELEC3-Nodejs-Manaois
```

Check the installed Node.js and npm versions:

```bash
node --version
npm --version
```

## How to Run

### Set 1 - Node.js Fundamentals

Switch to the set-1 branch before running the Set 1 activities.

```bash
git switch set-1
```

Start each activity from the repository root.

### N1 - Project Setup and Package Management

```bash
cd set1/n1-setup
npm install
npm start
cd ../..
```

### N2 - Modular Calculator

```bash
node set1/n2-calculator/index.js add 20 4
node set1/n2-calculator/index.js subtract 30 6
node set1/n2-calculator/index.js multiply 4 6
node set1/n2-calculator/index.js divide 120 5
node set1/n2-calculator/index.js average 40 8
```

Error handling tests:

```bash
node set1/n2-calculator/index.js divide 24 0
node set1/n2-calculator/index.js power 20 4
```

### N3 - File Manager with fs and path

```bash
cd set1/n3-file-manager

node index.js create example.txt "Hello Node.js"
node index.js read example.txt
node index.js update example.txt "Additional content"
node index.js delete example.txt
node index.js list

cd ../..
```

Use an unused filename when creating a new file.

---

### Set 2 - Node.js Server and API Development

Switch to the set-2 branch before running the Set 2 activities.

```bash
git switch set-2
```

Start each activity from the repository root.

**Note:** N4, N5, and N6 use port 8000. Stop the currently running server using `Ctrl + C` before starting another activity.

### N4 - Basic HTTP Server

Run the HTTP server:

```bash
node set2/n4-server/index.js
```

Open the following URLs in a web browser:

| Page | URL | HTTP Status |
|---|---|---|
| Home | http://127.0.0.1:8000/ | 200 OK |
| About | http://127.0.0.1:8000/about | 200 OK |
| Contact | http://127.0.0.1:8000/contact | 200 OK |
| Page Not Found | http://127.0.0.1:8000/menu | 404 Not Found |

Press `Ctrl + C` to stop the server.

### N5 - REST-style API

Run the student REST API:

```bash
node set2/n5-api/index.js
```

Open Postman and use the following base URL:

```text
http://127.0.0.1:8000
```

#### API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/students | Retrieve all students | 200 OK |
| GET | /api/students/1 | Retrieve a single student | 200 OK |
| POST | /api/students | Add a new student | 201 Created |
| PUT | /api/students/4 | Update a student | 200 OK |
| DELETE | /api/students/4 | Delete a student | 200 OK |
| GET | /api/students/4 | Test a nonexistent student | 404 Not Found |

#### Sample POST Request Body

Select Body, raw, and JSON in Postman.

```json
{
    "name": "Matt Zacarias",
    "course": "BSIT"
}
```

#### Sample PUT Request Body

```json
{
    "name": "Matt Zacarias",
    "course": "BSCS"
}
```

Use the actual student ID returned by the POST request
when performing PUT and DELETE operations.

Student records are stored in memory and reset when
the server restarts.

[View N5 API Documentation](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/blob/set-2/set2/n5-api/README.md)

Press `Ctrl + C` to stop the server.

### N6 - Middleware and API Testing

Run the REST API with middleware:

```bash
node set2/n6-middleware/index.js
```

Open Postman and use the following base URL:

```text
http://127.0.0.1:8000
```

The program implements two middleware functions:

- **Logger Middleware:** Records the HTTP method, request URL, date, and time in the terminal.
- **JSON Middleware:** Automatically sets the Content-Type response header to application/json.

Both middleware functions use `next()` to continue
processing the request.

#### Middleware Request Flow

```text
Client Request
      |
      v
Logger Middleware
      |
    next()
      |
      v
JSON Middleware
      |
    next()
      |
      v
Request Handler
      |
      v
JSON Response
```

#### API Testing

| Method | Endpoint | Expected Status |
|---|---|---|
| GET | /api/students | 200 OK |
| GET | /api/students/1 | 200 OK |
| POST | /api/students | 201 Created |
| PUT | /api/students/4 | 200 OK |
| DELETE | /api/students/4 | 200 OK |
| GET | /api/students/4 | 404 Not Found |

Use the same sample POST and PUT request bodies
provided in N5.

Use the actual student ID returned by the POST request
for the PUT and DELETE operations.

Check the response headers in Postman to verify
that Content-Type is application/json.

Check the VS Code terminal to view the request logs
generated by the logger middleware.

Press `Ctrl + C` to stop the server.

## Program Screenshots

## Set 1 - Program Outputs

### N1 - Project Setup and Package Management

#### Node.js and npm Version Check

![Version Check](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n1-setup/screenshots/01-version-check.png)

#### npm Project Initialization

![npm Initialization](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n1-setup/screenshots/02-npm-init.png)

#### Package Configuration

![Package JSON](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n1-setup/screenshots/03-package-json.png)

#### Program Execution

![npm Start](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n1-setup/screenshots/04-npm-start.png)

#### Written Answers

[View N1 Written Answers](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/blob/set-1/set1/n1-setup/N1_answers.docx)

---

### N2 - Modular Calculator

#### Addition

![Addition](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/01-addition.png)

#### Subtraction

![Subtraction](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/02-subtraction.png)

#### Multiplication

![Multiplication](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/03-multiplication.png)

#### Division

![Division](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/04-division.png)

#### Average

![Average](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/05-average.png)

#### Division by Zero

![Division by Zero](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/06-division-by-zero.png)

#### Unknown Operation

![Unknown Operation](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n2-calculator/screenshots/07-unknown-operation.png)

---

### N3 - File Manager with fs and path

#### Create Files

![Create Files](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/01-create.png)

#### Read File

![Read File](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/03-read.png)

#### Update File

![Update File](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/04-update.png)

#### Delete File

![Delete File](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/02-delete.png)

#### List Files

![List Files](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/05-list.png)

#### Missing File - Read Error

![Read Error](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/06-read-error.png)

#### Missing File - Delete Error

![Delete Error](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-1/set1/n3-file-manager/screenshots/07-delete-error.png)

---

## Set 2 - Program Outputs

### N4 - Basic HTTP Server

#### Home Page

![Home Page](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n4-server/screenshots/01-home.png)

#### About Page

![About Page](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n4-server/screenshots/02-about.png)

#### Contact Page

![Contact Page](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n4-server/screenshots/03-contact.png)

#### 404 - Page Not Found

![Page Not Found](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n4-server/screenshots/04-page-not-found.png)

---

### N5 - REST-style API

#### GET - Retrieve All Students

![GET All Students](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/01-get-all.png)

#### GET - Retrieve Single Student

![GET Single Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/02-get-one.png)

#### POST - Add Student

![POST Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/03-post-student.png)

#### PUT - Update Student

![PUT Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/04-put-student.png)

#### DELETE - Remove Student

![DELETE Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/05-delete-student.png)

#### 404 - Student Not Found

![Student Not Found](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n5-api/screenshots/06-not-found.png)

#### API Documentation

[View N5 API Documentation](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/blob/set-2/set2/n5-api/README.md)

---

### N6 - Middleware and API Testing

#### GET - Retrieve All Students

![GET All Students](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/01-get-all.png)

#### GET - Retrieve Single Student

![GET Single Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/02-get-one.png)

#### POST - Add Student

![POST Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/03-post-student.png)

#### PUT - Update Student

![PUT Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/04-put-student.png)

#### DELETE - Remove Student

![DELETE Student](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/05-delete-student.png)

#### 404 - Student Not Found

![Student Not Found](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/06-not-found.png)

#### Terminal Logger Output

![Logger Output](https://raw.githubusercontent.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/set-2/set2/n6-middleware/screenshots/07-logger-output.png)

#### Written Answers

[View N6 Written Answers](https://github.com/danieleidderfm-cpu/ELEC3-Nodejs-Manaois/blob/set-2/set2/n6-middleware/N6_answers.docx)

---

## Technologies Used

- JavaScript
- Node.js
- npm
- Node.js HTTP Module
- Node.js fs and path Modules
- HTML and CSS
- JSON
- REST API
- Postman
- Visual Studio Code
- Git and GitHub

## Learning References

- [Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [npm Documentation](https://docs.npmjs.com/)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js Path Documentation](https://nodejs.org/api/path.html)
- [Postman Documentation](https://learning.postman.com/docs/)

---

**Daniel Eidderf P. Manaois**

IV-BSIT-A

ELEC 3 - Node.js Programming | Academic Year 2026-2027
