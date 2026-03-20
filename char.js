const { defFilePath } = require("./constants/defFilePath.constants");
const { ReadJson } = require("./utilites/json.utils");

const characters = ReadJson(defFilePath);

module.exports = { characters };