// Name: Daniel Eidderf P. Manaois
// Section: IV-BSIT-A
// Activity: N6 - Middleware and API Testing
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;
const HOST = "127.0.0.1";

// Sample student records
let students = [
    { id: 1, name: "Jay-R Cadorna", course: "BSIT" },
    { id: 2, name: "John Louie Caasi", course: "BSIT" },
    { id: 3, name: "Ace Pacopac", course: "BSIT" }
];

let nextId = 4;

// Logger middleware
function logger(req, res, next) {
    const dateTime = new Date().toLocaleString("en-PH", {
        timeZone: "Asia/Manila"
    });

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// JSON middleware
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// Send a JSON response
function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data, null, 2));
}

// Read the JSON request body
async function readBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Validate student information
function isValidStudent(data) {
    return (
        data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.course === "string" &&
        data.course.trim() !== ""
    );
}

// Handle API routes
async function handleRequest(req, res) {
    const method = req.method;
    const url = req.url.split("?")[0];

    const match = url.match(/^\/api\/students\/(\d+)$/);
    const id = match ? Number(match[1]) : null;

    try {
        // GET - Retrieve all students
        if (method === "GET" && url === "/api/students") {
            return sendJSON(res, 200, students);
        }

        // GET - Retrieve a specific student
        if (method === "GET" && match) {
            const student = students.find(s => s.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            return sendJSON(res, 200, student);
        }

        // POST - Add a new student
        if (method === "POST" && url === "/api/students") {
            const data = await readBody(req);

            if (!isValidStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Name and course are required"
                });
            }

            const newStudent = {
                id: nextId++,
                name: data.name.trim(),
                course: data.course.trim()
            };

            students.push(newStudent);

            return sendJSON(res, 201, newStudent);
        }

        // PUT - Update an existing student
        if (method === "PUT" && match) {
            const student = students.find(s => s.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            const data = await readBody(req);

            if (!isValidStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Name and course are required"
                });
            }

            student.name = data.name.trim();
            student.course = data.course.trim();

            return sendJSON(res, 200, student);
        }

        // DELETE - Remove a student
        if (method === "DELETE" && match) {
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            students.splice(index, 1);

            return sendJSON(res, 200, {
                message: "Student deleted successfully"
            });
        }

        // Handle unknown endpoints
        return sendJSON(res, 404, {
            message: "Endpoint not found"
        });

    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendJSON(res, 400, {
                message: "Invalid JSON request"
            });
        }

        return sendJSON(res, 500, {
            message: "Internal server error"
        });
    }
}

// Execute middleware before the route handler
const server = http.createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            handleRequest(req, res);
        });
    });
});

// Start the server
server.listen(PORT, HOST, () => {
    console.log("=== N6 - MIDDLEWARE AND API TESTING ===");
    console.log("Name: Daniel Eidderf P. Manaois");
    console.log("Section: IV-BSIT-A");
    console.log(`Server running at http://${HOST}:${PORT}`);
    console.log("Logger middleware enabled.");
    console.log("JSON middleware enabled.");
    console.log("Press Ctrl + C to stop the server.");
    console.log("----------------------------------------");
});