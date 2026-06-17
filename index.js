const express = require('express');
const login = require('./login');
const cors = require('cors');

// Instanciando apenas com usuário e senha
const Pessoa = new login("hoberto", "123"); 

const app = express();
const port = 3000;

let idsgerados = [2, 6, 7, 8];

app.use(cors());
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/login', (req, res) => {
    const { user, pass } = req.body;
    if (Pessoa.username === user && Pessoa.password === pass) {
        Pessoa.id = idsgerados[0];
        res.json({ ok: true, id: Pessoa.id });
    } else {
        res.sendStatus(401); 
    }
});

app.get('/login', (req, res) => {
    res.json({ id: Pessoa.id, user: Pessoa.username, pass: Pessoa.password });
});

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});