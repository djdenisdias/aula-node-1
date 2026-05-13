const fs = require("fs");
const path = require("path");

// Criar uma pasta
// fs.mkdir(path.join(__dirname, "/teste"), (err) => {
//   if (err) {
//     return console.log(">>>Erro<<<", err);
//   }
//   console.log("Diretório criado com sucesso!");
// });

// Criar um arquivo
// fs.writeFile(
//   path.join(__dirname, "teste", "arquivo.txt"),
//   "Olá mundo!",
//   (err) => {
//     if (err) {
//       return console.log(">>>ERRO<<<", err);
//     }

//     console.log("Arquivo criado com sucesso!");
//   },
// );

// Adicionar conteúdo a um arquivo
// fs.appendFile(
//   path.join(__dirname, "teste", "arquivo.txt"),
//   " Conteúdo adicional",
//   (err) => {
//     if (err) {
//       return console.log(">>>ERRO<<<", err);
//     }

//     console.log("Arquivo modificado com sucesso!");
//   },
// );

// Ler arquivos
fs.readFile(
  path.join(__dirname, "/teste", "arquivo.txt"),
  "utf8",
  (err, data) => {
    if (err) {
      return console.log(">>>ERRO<<<", err);
    }

    console.log("CONTEÚDO:", data);
  },
);
