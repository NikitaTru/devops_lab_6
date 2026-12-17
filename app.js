const http = require('http');
 
const PORT = 3000;
const VERSION = 'v1';
 
const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });
 
    res.end(`
        <html>
            <head>
                <title>DevOps CI/CD Lab</title>
            </head>
            <body>
                <h1>DevOps CI/CD Application</h1>
                <h2>Version: ${VERSION}</h2>
                <p>Deployed automatically with GitHub Actions</p>
            </body>
        </html>
    `);
});
 
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
