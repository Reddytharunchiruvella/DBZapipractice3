const { missChar } = require("../utilites/missing.utils");

const charValidation = (req, res, next) => {
  const requiredFields = [
    "id",
    "name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
    "deletedAt",
  ];

  const missingFields = missChar(requiredFields, req.body);

  if (missingFields) {
    res.status(400).json({
      message: "miss-matched feilds!!!",
      details: missingFields,
    });
    return;
  }
  next();
};

module.exports = { charValidation };
