const express = require('express');
const controller = require('../controllers/profileController');
const { validateProfile } = require('../middleware/validate');
const validateId = require('../middleware/validateId');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', validateId, controller.getById);
router.post('/', validateProfile, controller.create);
router.put('/:id', validateId, validateProfile, controller.update);
router.delete('/:id', validateId, controller.remove);

module.exports = router;
