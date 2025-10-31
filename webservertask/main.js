// main.js
// Membuat Web Server sederhana menggunakan Node.js (tanpa Express)

const http = require("http");
const { handleRequest } = require("./modules/handler");

const port = 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  const url = req.url.toLowerCase(); // Normalisasi URL
  const output = handleRequest(url);

  // Jika output "Bad Request", ubah status jadi 400
  if (output === "Bad Request") {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("Bad Request");
  } else {
    res.end(output);
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
