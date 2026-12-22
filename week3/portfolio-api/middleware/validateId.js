module.exports = (req, res, next) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ error: 'ID must be a positive integer' });
  }
  next();
};
