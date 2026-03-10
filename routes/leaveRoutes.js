const express = require('express');
const leaveController = require('../controllers/leaveController');

const router = express.Router();

router.post('/leave', leaveController.addLeave);
router.get('/leave', leaveController.getLeaves);
router.get('/leave/:employeeId', leaveController.getLeaveByEmployee);
router.put('/leave/:id', leaveController.updateLeave);
router.delete('/leave/:id', leaveController.deleteLeave);

module.exports = router;