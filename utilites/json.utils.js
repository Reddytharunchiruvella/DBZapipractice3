const fs = require("fs");
// const { defFilePath } = require("../constants/defFilePath.constants")

const ReadJson = (filepath) => {
  try {
    const readFile = fs.readFileSync(filepath);
    const parseData = JSON.parse(readFile);
    // console.log(parseData)
    return parseData;
  } catch (error) {
    console.log("error occured in file read :", error);
    return false;
  }
};
// ReadJson(defFilePath)

const WriteJson = (filepath, data) => {
  try {
    fs.writeFileSync(filepath, JSON.stringify(data));
    return true;
  } catch (error) {
    console.log("error occured in file write :", error);
    return false;
  }
};

module.exports = { ReadJson ,WriteJson};
