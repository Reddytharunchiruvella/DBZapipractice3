const express = require("express");
const { characters } = require("./char");
const { charValidation } = require("./validation/createchar.validation");
const { charController } = require("./controllers/createchar.controller");
const { deletechar } = require("./validation/deletechar.validation");
const { delCharController } = require("./controllers/deletechar.controller");

const app = express();

app.use(express.json());

app.get("/getcharacters", (req, res) => {
  res.status(200).json(characters);
});

app.post("/createcharacters", charValidation, charController);

app.post("/deletecharacters", deletechar, delCharController);

PORT = 5001;

app.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}!!!`);
});
