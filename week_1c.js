const express=require('express');
const app=express();

//custom middleware that logs the request method and url
function loggerMiddleware(req,res,next){
    console.log('Request: ${req.method} ${req.url}');
    next(); //pass control to next handler
};

//use the middleware for all routes
app.use(loggerMiddleware);
app.get('/',(req,res)=>
{
    res.send('23A91A6196<br>Hello from home route');
});
app.get('/about',(req,res)=>
{
    res.send('23A91A6196<br>Hello from about route');
});
app.listen(1245,()=>
{
    console.log('Server running at http://localhost:1245');
});