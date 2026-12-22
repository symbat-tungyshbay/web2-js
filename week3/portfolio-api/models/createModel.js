// Builds an in-memory model. Data resets when the server restarts.
module.exports = (fields, items = []) => {
  let nextId = items.length + 1;

  // Keep only the allowed fields, so a client cannot set the id or add extras
  const pick = (data) =>
    Object.fromEntries(fields.map((field) => [field, data[field].trim()]));

  return {
    findAll: () => items,
    findById: (id) => items.find((item) => item.id === id),
    create(data) {
      const item = { id: nextId++, ...pick(data) };
      items.push(item);
      return item;
    },
    update(id, data) {
      const item = this.findById(id);
      if (item) Object.assign(item, pick(data));
      return item;
    },
    remove(id) {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) return false;
      items.splice(index, 1);
      return true;
    },
  };
};
