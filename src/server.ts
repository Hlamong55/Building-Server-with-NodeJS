import { createServer, IncomingMessage, Server, ServerResponse } from "http";

const server: Server = createServer((req: IncomingMessage , res: ServerResponse) => {

    // console.log("Request:", req);
    // console.log("Response: ", res)
    // console.log(req.url);
    // console.log(req.method);
    const url = req.url
    const method = req.method


    if (url === "/" && method === "GET") {
        // console.log("This is root route");
        res.writeHead(200, {"Conttent-Type" : "application/json"});
        res.end(JSON.stringify({ message: "This is root route" }));

    } else if (url?.startsWith("/products")) {
        res.writeHead(200, {"Conttent-Type" : "application/json"});
        res.end(JSON.stringify({ message: "This is Product section" }));

    } else {
        // console.log("This route is not defined");
        res.writeHead(200, {"Conttent-Type" : "application/json"});
        res.end(JSON.stringify({ message: "This route is not defined" }));
    }
})


server.listen(5000, () => {
    console.log("Server is running succesfully!!");
})