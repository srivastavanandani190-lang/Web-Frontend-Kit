//const http=require('http');
const express=require('express');
const app=express();

// app is an instance of express which is a function that creates an express application
// method is an HTTP method.
// path is the URL path.
// handler is a function executed when the route is matched.

app.get('/',(req,res)=>{
    res.send('Hello World');
});
app.get('/about',(req,res)=>{
    res.send('About Page');
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
//internally it uses http module to create server and listen on port 3000
//it is framework built on top of http module to make it easier to create server and handle routes and requests
