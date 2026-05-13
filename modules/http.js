const http = require("http");

const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.writeHead(200, { "Contente-Type": "text/html; charset=utf-8" });
    res.end("<h1>Página principal</h1>");
  }

  if (req.url === "/users") {
    const users = [
      {
        nome: "Ana Silva",
        email: "ana.silva@exemplo.com",
      },
      {
        nome: "Bruno Oliveira",
        email: "bruno.oliveira88@teste.br",
      },
      {
        nome: "Carla Souza",
        email: "carlinha.souza@mail.com",
      },
      {
        nome: "Daniel Santos",
        email: "dsantos.dev@provedor.net",
      },
      {
        nome: "Eduarda Lima",
        email: "eduarda.lima@webmail.com",
      },
      {
        nome: "Felipe Pereira",
        email: "felipe.p85@exemplo.com",
      },
      {
        nome: "Gabriela Rocha",
        email: "gabi.rocha@servico.br",
      },
      {
        nome: "Henrique Alves",
        email: "henrique.alves@dominio.com",
      },
      {
        nome: "Isabela Costa",
        email: "isa.costa@contato.net",
      },
      {
        nome: "João Mendes",
        email: "joao.mendes@empresa.com",
      },
    ];

    res.writeHead(200, { "Contente-Type": "application/json" });
    res.end(JSON.stringify(users));
    // res.end(JSON.parse(users));
  }
});

server.listen(port, () => console.log(`Rodando na porta ${port}`));
