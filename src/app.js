const express = require('express');
const app = express();

app.use("/", (err, req, res, next) => {
    res.status(500).send({message: err.message});
});
app.get('/getAllUser', (req, res) => {
    try{

        throw new Error('Database connection failed');
    } catch(err)
    {
        res.status(500).send("something went wrong");
    }
}
);

app.use("/", (err, req, res, next) => {
    res.status(500).send({message: err.message});
});



app.listen(7777, ()=>{
    console.log('Server is running on port 7777');
});