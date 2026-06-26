const express = require('express');
const router = express.Router();
const { getClasses, addClass, deleteClass, enrollMember } = require('../controllers/classController');

router.get('/', getClasses);
router.post('/', addClass);
router.delete('/:id', deleteClass);
router.post('/:id/enroll', enrollMember);

module.exports = router;
