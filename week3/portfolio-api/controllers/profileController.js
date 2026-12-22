const createController = require('./createController');
const profileModel = require('../models/profileModel');

module.exports = createController(profileModel, 'Profile');
