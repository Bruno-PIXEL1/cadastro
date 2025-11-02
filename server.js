
const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/cadastro', (req, res) => {
  const { nome, idade, email, cidade } = req.body;

  if (!nome || !idade || !email) {
    return res.send('<h3>Por favor, preencha todos os campos obrigatórios!</h3>');
  }

  res.send(`
    <html>
      <head><title>Cadastro Realizado</title></head>
      <body style="font-family: Arial; padding: 20px;">
        <h2>✅ Cadastro realizado com sucesso!</h2>
        <p><b>Nome:</b> ${nome}</p>
        <p><b>Idade:</b> ${idade}</p>
        <p><b>E-mail:</b> ${email}</p>
        <p><b>Cidade:</b> ${cidade || 'Não informada'}</p>
        <a href="/">Voltar ao formulário</a>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
