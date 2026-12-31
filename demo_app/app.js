const http = require("http");

const PORT = process.env.PORT || 3000;

function add(a, b) {
  return a + b;
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", sumExample: add(2, 3) }));
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from EC2 + Git + Jenkins!\n");
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = { add };
