const http = require("http");
const fs = require("fs");    
const path = require("path");     


const PORT = 3000;


const serveFile = (filePath, res, statusCode = 200) => {
  fs.readFile(filePath, (err, data) => {
    if (err) {
    
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
    } else {
     
      res.writeHead(statusCode, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
};


const server = http.createServer((req, res) => {
  console.log(`Request received: ${req.url}`);

  
  if (req.url === "/home") {
    serveFile(path.join(__dirname, "pages", "home.html"), res);
  } 
  else if (req.url === "/about") {
    serveFile(path.join(__dirname, "pages", "about.html"), res);
  } 
  else if (req.url === "/contact") {
    serveFile(path.join(__dirname, "pages", "contact.html"), res);
  } 
  else {
    
    serveFile(path.join(__dirname, "pages", "404.html"), res, 404);
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${3000}`);
});