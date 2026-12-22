const express = require('express');
const controller = require('../controllers/skillController');
const { validateSkill } = require('../middleware/validate');
const validateId = require('../middleware/validateId');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', validateId, controller.getById);
router.post('/', validateSkill, controller.create);
router.put('/:id', validateId, validateSkill, controller.update);
router.delete('/:id', validateId, controller.remove);

module.exports = router;
