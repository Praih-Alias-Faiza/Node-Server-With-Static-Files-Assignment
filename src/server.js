// import http from "http";

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hello from Node server!");
// });

// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });


import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    return res.end("Home Page");
  }

  if (req.url === "/about") {
    return res.end("About Page");
  }

  res.statusCode = 404;
  res.end("Not Found");
});

server.listen(3000);