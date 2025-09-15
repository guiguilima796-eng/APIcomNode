console.log('Iniciando servidor...');

import express, { json, request, response }  from "express"
import { PrismaClient } from './generated/prisma/index.js'

const prisma = new PrismaClient()


const app = express()
app.use(express.json())



app.post('/usuarios', async(req,res) =>{

    await prisma.user.create({
        data:{
            email:req.body.email,
            name:req.body.name,
            age:req.body.age

        }
    })

    console.log('Corpo recebido:', req.body);
    res.status(201).json(req.body)
})

app.get('/usuarios',async (req , res) =>{

    let usuarios =[]
    if(req.query){
        usuarios = await prisma.user.findMany({
            where:{
                name:req.query.name,
                email:req.query.email,
                age:req.query.age
        }
        })
        
    }else{
        const usuarios = await prisma.user.findMany()
        
    }
    
    res.status(200).json(usuarios)
})

app.put('/usuarios/:id',async(req,res)=>{
    await prisma.user.update({
        where:{
            id: req.params.id
        },
        data: {
            email:req.body.email,
            name:req.body.name,
            age:req.body.age
        }
    })

    res.status(201).json(req.body)
})

app.delete('/usuarios/:id',async(req,res)=>{
    await prisma.user.delete({
        where:{
            id: req.params.id
        }
    })

    res.status(201).json({message:'Usurio deletado'})
})

app.listen(3000)

//usuario do banco:guigui
//senha do banco:guigol