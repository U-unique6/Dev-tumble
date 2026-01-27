const express = require('express');
const app = express();


// console.log('Hello, World!');
app.get('/about', (req, res, next) => {
    // console.log('This is the about page. 2');
    // res.send('This is the about page.');
    next();
});
app.get('/about', (req, res, next) => {
    // console.log('This is the about page. 1');
    res.send('Hello, World!');
    // next();
}); 




app.listen(7777, ()=>{
    console.log('Server is running on port 7777');
});