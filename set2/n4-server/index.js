// Name: Daniel Eidderf P. Manaois
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;
const HOST = "127.0.0.1";

// Reusable HTML layout for all pages
function createPage(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${title}</title>

        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                background: #f1f5f9;
                color: #1e293b;
                text-align: center;
            }

            header {
                background: #1e293b;
                color: white;
                padding: 25px;
            }

            nav a {
                color: white;
                text-decoration: none;
                margin: 0 15px;
            }

            nav a:hover {
                color: #93c5fd;
            }

            main {
                background: white;
                max-width: 700px;
                margin: 50px auto;
                padding: 40px;
                border-radius: 12px;
                box-shadow: 0 4px 12px #00000015;
            }

            p {
                line-height: 1.6;
            }

            footer {
                background: #1e293b;
                color: white;
                padding: 20px;
            }

            .error {
                color: #dc2626;
            }
        </style>
    </head>

    <body>
        <header>
            <h1>My Node.js Website</h1>

            <nav>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            ELEC 3 | N4 - Basic HTTP Server | 2026
        </footer>
    </body>
    </html>
    `;
}

// Create the HTTP server
const server = http.createServer((req, res) => {

    let title;
    let content;
    let statusCode = 200;

    // Home page
    if (req.url === "/") {
        title = "Home";

        content = `
            <h1>Welcome to My Website</h1>
            <p>Daniel Eidderf P. Manaois</p>
            <p>IV-BSIT-A</p>
            <p>ELEC 3 - Node.js Programming</p>
        `;
    }

    // About page
    else if (req.url === "/about") {
        title = "About";

        content = `
            <h1>About Me</h1>
            <p>Daniel Eidderf P. Manaois</p>
            <p>
                I am an Information Technology student
                learning web development and server-side
                programming using Node.js.
            </p>
        `;
    }

    // Contact page
    else if (req.url === "/contact") {
        title = "Contact";

        content = `
            <h1>Contact Me</h1>
            <p>Daniel Eidderf P. Manaois</p>
            <p>Section: IV-BSIT-A</p>
            <p>
                You may contact me through my social media accounts.
            </p>
        `;
    }

    // Handle unknown URLs
    else {
        title = "404 - Page Not Found";
        statusCode = 404;

        content = `
            <h1 class="error">404</h1>
            <h2>Page not found</h2>
            <p>The requested page does not exist.</p>
            <p>Daniel Eidderf P. Manaois</p>
            <a href="/">Back to Home</a>
        `;
    }

    // Set response status and content type
    res.writeHead(statusCode, {
        "Content-Type": "text/html; charset=utf-8"
    });

    // Send the HTML response
    res.end(createPage(title, content));
});

// Start the server
server.listen(PORT, HOST, () => {
    console.log("=== N4 - BASIC HTTP SERVER ===");
    console.log("Name: Daniel Eidderf P. Manaois");
    console.log("Section: IV-BSIT-A");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Press Ctrl + C to stop the server.");
});