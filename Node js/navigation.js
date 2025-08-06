const http=require("http");
const server=http.createServer((req, res)=>{
    if (req.url == '/'){
       res.end(`<h1> Welcome to the Home page</h1> <p><a href='/about'> About </a> | <a href= '/Contact'> Contact</a></p>`);
    }
    else if (req.url =="/about"){
        res.end("<h1> About page </h1> <p> This is About page.</p> <p><a href='/' >Go Back </a>")
    }
    else if (req.url =="/Contact"){
        res.end("<h1> Contact page </h1> <p>Email: example@gmail.com</p> <p><a href='/' >Go Back </a>")
    }
    else {
       res.end("<h1>Not Found </h1> <p>Page not found</p> <p><a href='/' >Go Home </a>")
    }
});
server.listen(3000, ()=>{
    console.log("server running on http://localhost:3000");
})