const express = require('express')
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'User API is running' })
});

// app.listen(PORT, () => {
//     console.log(`Server running on http:??localhost:${PORT}`);
// });

let users = []
let nextId = 1;

// POST
app.post('/users', (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({error: 'name, email and age are required' });
    }

    const user = {id: nextId++, name, email, age };
    users.push(user);
    res.status(201).json(user)
});

// GET
app.get('/users',( req, res) => {
    res.json(users);
});

app.get('/users/:id',(req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({error: 'User not found' })
    }

    res.json(user);
});

// PUT
app.put('/users/:id',(req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({error: 'User not found' })
    }

    const { name, email, age } = req.body;
    if (name) user.name = name
    if (email) user.email = email
    if (age) user.age = age

    res.json(user);
});

// DELETE
app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if(index === -1) {
        return res.status(404).json({error: 'User not found'});
    }

    users.splice(index, 1);
    res.status(204).send()
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})