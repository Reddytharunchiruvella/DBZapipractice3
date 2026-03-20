const missChar = (requiredfields, reqbody) => {
  missingFields = [];

  requiredfields.map((eachitem) => {
    if (!reqbody[eachitem]) {
      missingFields.push(eachitem);
    }
  });
  if (missingFields.length > 0) {
    return missingFields;
  }
};

module.exports = { missChar };
