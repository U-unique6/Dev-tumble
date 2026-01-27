const express = require('express');
const app = express();


app.get('/', (req, res)=>{
    res.send('Welcome to DevTinder API');
}
);

app.post('/api/users', (req, res)=>{
    // Logic to create a new user
    res.send('User created');
}
);  
app.delete('/api/users/:id', (req, res)=>{
    // Logic to delete a user by ID
    res.send(`User with ID ${req.params.id} deleted`);
}
);  
app.put('/api/users/:id', (req, res)=>{
    // Logic to update a user by ID
    res.send(`User with ID ${req.params.id} updated`);
}
);  
app.patch('/api/users/:id', (req, res)=>{ 
    // Logic to partially update a user by ID
    res.send(`User with ID ${req.params.id} partially updated`);
}
);  



app.listen(5000, ()=>{
    console.log('Server is running on port 5000');
});