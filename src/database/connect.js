const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@cursonodejs.xalbfke.mongodb.net/?appName=CursoNodeJS`,
    );
    console.log("SUCESSO AO CONECTAR AO BANCO DE DADOS");
  } catch (err) {
    console.log(">>>[ERRO AO CONECTAR AO BANCO DE DADOS]<<<", err);
  }
};

module.exports = connectToDatabase;
