import { createServer, IncomingMessage, Server, ServerResponse } from "http";

const server: Server = createServer((req: IncomingMessage , res: ServerResponse) => {
    // console.log("Request:", req);
    // console.log("Response: ", res)
    // console.log(req.url);
    // console.log(req.method);
    const url = req.url
    const method = req.method

    
})

server.listen(5000, () => {
    console.log("Server is running succesfully!!");
})