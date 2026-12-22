// Turns requests into model calls and HTTP responses
module.exports = (model, label) => {
  const notFound = (res) => res.status(404).json({ error: `${label} not found` });

  return {
    getAll: (req, res) => res.json(model.findAll()),
    getById(req, res) {
      const item = model.findById(Number(req.params.id));
      return item ? res.json(item) : notFound(res);
    },
    create: (req, res) => res.status(201).json(model.create(req.body)),
    update(req, res) {
      const item = model.update(Number(req.params.id), req.body);
      return item ? res.json(item) : notFound(res);
    },
    remove(req, res) {
      const removed = model.remove(Number(req.params.id));
      return removed ? res.json({ message: `${label} deleted` }) : notFound(res);
    },
  };
};
