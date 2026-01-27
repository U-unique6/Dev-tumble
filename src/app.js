const express = require('express');
const app = express();
const {adminAuth , userAuth} = require ('./middlewares/auth');

app.use("/admin", adminAuth);

app.get('/user/login', (req, res) => {
    res.send('Welcome to the Home Page');
}); 
app.get('/admin/getalldata', (req, res) => {
    res.send('Welcome Admin get data');
});
app.get('/admin/secret', (req, res) => {
    res.send('Admin Secret Data');
});
app.get('/user', userAuth, (req, res) => {
    res.send('Welcome User');
}); 



app.listen(7777, ()=>{
    console.log('Server is running on port 7777');
});