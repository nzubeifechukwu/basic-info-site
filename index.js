const { createServer } = require("node:http");
const fs = require("node:fs");

fs.readFile("index.html", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  const server = createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(data);
  });
  // console.log(data);

  const hostname = "localhost";
  const port = 8080;

  server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
  });
});
