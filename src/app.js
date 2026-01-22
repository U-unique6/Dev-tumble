const express = require('express');
const app = express();
app.use('/test', (req, res)=>{
    res.send('Hello World');
})
app.use('/', (req, res)=>{
    res.send('Welcome to DevTinder API');
});
app.listen(5000, ()=>{
    console.log('Server is running on port 5000');
});