const hp = require('http');
const port = 8000;
const server = hp.createServer(function(request,response)
{
	response.setHeader('Content-Type','text/html');
	if(request.url == "/home") //endpoint1
	{
		response.write("<h1 style='color:red'>Welcome to Home page of my website");
        	response.write("<h2>Home page</h2>")
		response.end();	
	}

	if(request.url == "/login") //endpoint1
	{
		response.write("<h1 style='color:red'>Welcome to Login page of my website");
        	response.write("<h2>Login page</h2>")
        	response.end();
	}
});

server.listen(port,function()
{
	console.log("Server Started...");
	console.log("Server is listening on "+port);
});