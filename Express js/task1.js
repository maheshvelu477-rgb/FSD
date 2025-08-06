const express=require("express");
const app=express();
const port=3000;

// HomePage with Links

app.get('/',(req, res)=>{
res.send(`
      <h1>Welcome to the HomePage </h1>
      <ul>
      <li><a href="/about">About</a></li>
      <li><a href="/services">Services</a></li>
      <li><a href="/contact">Contact</a></li>
      </ul>
    `);
});

// About page
app.get('/about',(req, res)=>{
res.send(`
    <h1>About Us </h1> <p> This is the About Page </p>
    <a href="/"> Go back </a>
    `)    
})
// Services page

app.get('/services',(req,res)=>{
res.send(`
     <h1>Our Services Us </h1> <p> We offer great services </p>
    <a href="/"> Go back </a>
    `)    
})

// Contact Page

app.get('/contact',(req,res)=>{
res.send(`
     <h1>Our Services Us </h1> <p> Email: example@gmail.com </p>
    <a href="/"> Go back </a>
    `)    
})
// Start server 
app.listen(port, ()=>{
    console.log(`Server running at http://localhost:${port}`)
});
