//Server Creation and Request Handling

const http = require('http');
const server = http.createServer((req,res)=>{
    console.log("request made" + req.method + " to " + req.url);
    res.writeHead(200,{'Content-Type':'text/html'});
    res.end("Hello,World!");
});


//Listening 

server.listen(8080, function(){
    console.log("Server is awake and listening on localhost port: 8080");
});