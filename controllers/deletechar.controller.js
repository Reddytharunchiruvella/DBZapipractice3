const { characters } = require("../char");
const { defFilePath } = require("../constants/defFilePath.constants");
const { serviceData } = require("../services/character.service");
const { WriteJson } = require("../utilites/json.utils");

const delCharController = (req, res) => {
  const { id } = req.body;

  const response = serviceData();
  const finalData = response.filter((eachitem) => eachitem.id !== id);
  console.log(finalData)

  WriteJson(defFilePath, finalData);

  res.status(200).json({
    message: "successful!!!",
    details: characters,
  });
};

module.exports = { delCharController };
