const createModel = require('./createModel');

module.exports = createModel(
  ['name', 'level'],
  [{ id: 1, name: 'JavaScript', level: 'Intermediate' }]
);
