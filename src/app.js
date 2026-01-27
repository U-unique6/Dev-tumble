const express = require('express');
const app = express();


// console.log('Hello, World!');

app.use("/user", [(req, res, next)=>{
    console.log("This is the first middleware for /user route 1");
    next();
    // res.send("User Route");

},[(req, res, next)=>{
    console.log("This is the second middleware for /user route 2");
    next();
    // res.send("User Route 2");
}, (req, res, next)=>{
    console.log("This is the third middleware for /user route 3");
    next();
    // res.send("User Route 3");
}], [(req, res, next)=>{
    next();
    console.log("This is the fourth middleware for /user route 4");
    res.send("User Route 4" );
}]]);

app.listen(7777, ()=>{
    console.log('Server is running on port 7777');
});