const { createServer } = require("node:http");
const fs = require("node:fs");

const hostname = "localhost";
const port = 8080;

const server = createServer((req, res) => {
  if (req.url === "/") {
    fs.readFile("index.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    });
  } else if (req.url === "/about") {
    fs.readFile("about.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    });
  } else if (req.url === "/contact-me") {
    fs.readFile("contact-me.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    });
  } else {
    fs.readFile("404.html", "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
