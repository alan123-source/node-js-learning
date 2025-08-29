const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to home page");
    return; // stop further execution
  }

  if (req.url === "/about") {
    res.end("Here is our short history");
    return; // stop further execution
  }

  // For all other routes
  res.end(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">Back home</a>
  `);
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
/*Node.js HTTP Module — Full Notes
1️⃣ What is the http Module?

http is a built-in module in Node.js.

It allows Node.js to act as a web server.

You can create a server that listens for HTTP requests and sends HTTP responses.

No need to install anything — it comes with Node.js.

const http = require('http');


require('http') imports the module.

http now has functions like createServer().

2️⃣ Creating a Server
const server = http.createServer((req, res) => {
  // This function runs every time a request comes in
});


http.createServer() creates a new HTTP server.

The callback function (req, res) => {} is called every time a client requests something.

req (request object) — info about the client’s request:

req.url → the URL requested (/, /about, /contact)

req.method → HTTP method (GET, POST, etc.)

req.headers → headers sent by the client

res (response object) — used to send data back to the client:

res.end() → ends the response and sends data

res.write() → writes data but does not end response

res.writeHead(statusCode, headers) → optional, sets HTTP status and headers

3️⃣ Routing Based on URL
if (req.url === "/") {
  res.end("Welcome to home page");
  return;
}

if (req.url === "/about") {
  res.end("Here is our short history");
  return;
}


Checks the URL requested.

Responds differently based on / or /about.

return after res.end() ensures the function stops running, so we don’t accidentally call res.end() again (which will cause errors).

4️⃣ Handling 404 / Unknown Routes
res.end(`
  <h1>Oops!</h1>
  <p>We can't seem to find the page you are looking for</p>
  <a href="/">Back home</a>
`);


Any URL that doesn’t match / or /about goes here.

This is your custom 404 page.

You can send HTML, plain text, JSON, etc.

5️⃣ Listening on a Port
const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


server.listen(PORT) starts the server on a specific port.

Port is a number that identifies a service on your computer.

Common ports: 80 (HTTP), 443 (HTTPS), 3000, 5000, etc.

Callback function runs after the server successfully starts.

Console log confirms the server is running — very useful for debugging.

6️⃣ How the Request-Response Cycle Works

Client (browser) sends a request to localhost:5000

Node.js server receives the request

Callback (req, res) runs

Server checks req.url (routing)

Server sends a response using res.end()

Browser displays the response

7️⃣ Key Points About res.end()

res.end() ends the response. No more data can be sent after this.

You can send:

Plain text: "Hello World"

HTML: "<h1>Hello</h1>"

JSON: JSON.stringify({name: "Alan"})

Calling res.end() multiple times without return throws an error.*/