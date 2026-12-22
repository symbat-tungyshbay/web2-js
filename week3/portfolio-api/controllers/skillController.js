const createController = require('./createController');
const skillModel = require('../models/skillModel');

module.exports = createController(skillModel, 'Skill');
