const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let sorvetes = [
    {id:1, sabor: "Morango", preco: 15},
    {id:2, sabor: "Chocomenta", preco:35},
    {id:3, sabor: "Flocos", preco: 12}
];

app.get("/sorvete", (req,res) => {
    res.json(sorvetes);
});

app.get("/sorvete/qtd", (req,res) => {
    res.json(sorvetes.length)
});

app.get("/sorvete/primeiro", (req,res) => {
    res.json(sorvetes[0]);
});

app.get("/sorvete/ultimo", (req, res) => {
    if (sorvetes.length === 0) {
        return res.status(404).json({ error: "Nenhum sorvete cadastrado" });
    }

    const ultimoSorvete = sorvetes[sorvetes.length - 1];
    res.json(ultimoSorvete);
});

app.get("/sorvete/barato", (req, res) => {
     const sorvete = sorvetes.filter(s => s.preco <=12);
     res.json(sorvete)
})

app.get("/sorvete/mediaPreco", (req, res) => {
    let soma = 0
    sorvetes.forEach(s => {
        soma += s.preco
    });

    const media = soma/sorvetes.length
    res.json(media.toFixed(2))
})


app.get("/sorvete/:id", (req,res) => {
    const id = parseInt(req.params.id);
    const sorvete = sorvetes.find(s => s.id === id);

    if (sorvete) {
        res.json(sorvete);
    } else {
        res.status(404).json({error: "Sorvete não encontrado"});
    }
});

app.post("/sorvete", (req,res) => {
    const {sabor} = req.body;
    const {preco} = req.body;
    const Novosorvete = 
    {
        id : sorvetes.length +1,
        sabor,
        preco
    };

    sorvetes.push(Novosorvete)
    res.status(201).json(Novosorvete)
});

app.put("/sorvete/:id", (req,res)=>{
    const id = parseInt(req.params.id);
    const sorvete = sorvetes.find(s => s.id === id);

    const {sabor} = req.body;
    const {preco} = req.body;

    if(sorvete){
        sorvete.sabor = sabor;
        sorvete.preco = preco;
        res.json(sorvete)
    }


})

app.post("/sorvete/lote", (req,res)=>{
    const novoSorvete = req.body

    novoSorvete.forEach((sorvete)=>{
        const novo = {
            id: sorvetes.length + 1,
            sabor : sorvete.sabor,
            preco : sorvete.preco
            }

            sorvetes.push(novo)
    })

    res.json(sorvetes)


})

app.delete("/sorvete/:id", (req,res)=>{
    const id = parseInt(req.params.id);
    const index = sorvetes.findIndex(s => s.id === id);

    if(index !== -1){
        const sorveteDel = sorvetes.splice(index,1)
        res.json(sorveteDel[0])
    }
    else{
        res.status(404).json({error:"Sorvete não cadastrado"})
    }
})


app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});

