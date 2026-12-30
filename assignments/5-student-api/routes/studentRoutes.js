const router = require('express').Router();
const c = require('../controllers/studentController');
router.route('/').post(c.create).get(c.getAll);
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
module.exports = router;
