const createModel = require('./createModel');

module.exports = createModel(
  ['name', 'email', 'title', 'biography'],
  [{ id: 1, name: 'Aruzhan Example', email: 'aruzhan@example.com', title: 'Backend Developer', biography: 'Builds REST APIs.' }]
);
