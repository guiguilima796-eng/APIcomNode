console.log('Iniciando servidor...');

import express, { json, request, response }  from "express"


const app = express()
app.use(express.json())

const users = []

app.post('/usuarios', (req,res) =>{
    users.push(req.body)
    console.log('Corpo recebido:', req.body);
    res.status(200).send('o post Deu Certo')
})

app.get('/usuarios', (req , res) =>{
    
    res.status(200).json(users)
})

app.listen(3000)