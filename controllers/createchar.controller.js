const { defFilePath } = require("../constants/defFilePath.constants");
const { serviceData } = require("../services/character.service");
const { WriteJson } = require("../utilites/json.utils");

const charController = (req, res) => {
  const charRes = serviceData();
  const payload = req.body;
  charRes.push(payload);

    WriteJson(defFilePath, charRes);

  res.status(200).json({
    message: "successful!!!",
    details: charRes,
  });
};
module.exports = { charController };
