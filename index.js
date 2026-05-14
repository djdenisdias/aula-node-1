const dotenv = require("dotenv");
const connectToDatabase = require("./src/database/connect");

dotenv.config();

connectToDatabase();
require("./modules/express");

// const { Person } = require("./person.js");
// require("./modules/path.js");
// require("./modules/fileSystem");
// require("./modules/http");
// const person = new Person("Denis");
// console.log(person.sayMyName());
