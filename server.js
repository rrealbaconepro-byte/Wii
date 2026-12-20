
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8080;
const ROOT = __dirname;

const mimeTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
    let urlPath = decodeURIComponent(req.url.split("?")[0]);

    if (urlPath === "/") {
        urlPath = "/index.html";
    }

    const filePath = path.resolve(ROOT, "." + urlPath);

    if (!filePath.startsWith(ROOT + path.sep)) {
        return redirectNotFound(res);
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            return redirectNotFound(res);
        }

        res.writeHead(200, {
            "Content-Type":
                mimeTypes[path.extname(filePath).toLowerCase()] ||
                "application/octet-stream"
        });

        res.end(data);
    });
});

function redirectNotFound(res) {
    res.writeHead(302, {
        "Location": "/NotFound.html"
    });
    res.end();
}

server.listen(PORT, "0.0.0.0", () => {
    console.log(`HTTP server running on port ${PORT}`);
});
