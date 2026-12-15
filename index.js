const express = require('express')
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'User API is running' })
});

app.listen(PORT, () => {
    console.log('Server running on http:??localhost:${PORT}');
});

let users = []
let nextId = 1;

app.post('/users', (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({error: 'name, email and age are required' });
    }

    const user = {id: nextId++, name, email, age };
    users.push(user);
    res.status(201).json(user)
});

app.get('/users',( req, res) => {
    const {name, email, age} = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({error: 'name, email and are required'})
    }

    const user = {id: nextId++, name, email, age };
    users.push(user);
    res.status(201).json(user)
});