const express = require('express');
const login = require('./login');
const cors = require('cors');

// Instanciando apenas com usuário e senha
const Pessoa = new login("hoberto", "123"); 
//SE FOR FAZER TIRA ISSO E O PESSOA E FAZ UMA DATABASE!

const app = express(); 
const port = 3000; // PORTA

let idsgerados = [2, 6, 7, 8]; //TIRA ISSO SE FOR USAR DATABASE

app.use(cors()); //TIRA SE FOR HOSTEAR
app.use(express.static('public')); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/login', (req, res) => { // USANDO A ROTA POST
    const { user, pass } = req.body;
    if (Pessoa.username === user && Pessoa.password === pass) {  //MUDA A CONDIÇAO SE FOR FAZER COM DATABASE(SQLITE)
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
