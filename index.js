const express = require('express'); //servidor web
const fs = require('fs'); //sistema de arquivos
const path = require('path'); //manipulacao de caminhos

const app = express();
const PORT = 3000;

app.use(express.json());

/*
CLIENTES ENDPOINTS
*/
const clientesFile = path.join(__dirname, 'clientes.json');

function lerClientes() {
    if(!fs.existsSync(clientesFile)) {
        return [];
    }
    const dados = fs.readFileSync(clientesFile, 'utf8');
    try{
        return JSON.parse(dados) || [];

    }catch(e){
        return [];
    }
}

function salvarClientes(clientes) {
    fs.writeFileSync(clientesFile, JSON.stringify(clientes, null, 2), 'utf8');
}


app.post('/clientes', (req, res) => {
    const {cpf, nome, idade,endereco,bairro,contato} = req.body;
    
    if (!cpf || !nome || !idade || !endereco || !bairro || !contato) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
    }

    const cliente = lerClientes();

    if(cliente.some(c=> c.cpf===cpf)){
        return res.status(404).json({ message: 'CPF ja encontrado' });
}

    const novoCliente = {cpf,   nome, idade,  endereco, bairro,contato};
 cliente.push(novoCliente);
 salvarClientes(cliente);  

res.status(201).json({ message: 'Cliente cadastrado com sucesso', cliente: novoCliente });

});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});