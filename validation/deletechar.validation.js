const deletechar = (req, res, next) => {
  const { id } = req.body;

  if (!id) {
    res.status(400).json({
      message: "id didn't matched!!!",
    });
    return;
  }
  next();
};

module.exports = { deletechar };
