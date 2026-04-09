import express from 'express';
import cors from 'cors';
import listaStartups from './startups.js';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/startups', (req, res) => {
  res.json(listaStartups);
});

app.post('/startups', (req, res) => {
  const { nome, especialidade, anoAbertura } = req.body;
  const novaStartup = { 
    id: Date.now(), 
    nome, 
    especialidade, 
    anoAbertura: Number(anoAbertura) 
  };
  listaStartups.push(novaStartup);
  res.status(201).json(novaStartup);
});

app.delete('/startups/:id', (req, res) => {
  const idParaDeletar = parseInt(req.params.id);
  const index = listaStartups.findIndex(s => s.id === idParaDeletar);
  if (index !== -1) {
    listaStartups.splice(index, 1);
    res.status(200).json({ mensagem: "Deletado com sucesso" });
  } else {
    res.status(404).json({ erro: "Não encontrada" });
  }
});

app.put('/startups/:id', (req, res) => {
  const idParaEditar = parseInt(req.params.id);
  const index = listaStartups.findIndex(s => s.id === idParaEditar);
  if (index !== -1) {
    listaStartups[index].nome = req.body.nome;
    listaStartups[index].especialidade = req.body.especialidade;
    listaStartups[index].anoAbertura = Number(req.body.anoAbertura);
    res.status(200).json(listaStartups[index]);
  } else {
    res.status(404).json({ erro: "Não encontrada" });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});