const express = require('express');
const payslipController = require('../controllers/payslipController');
const router = express.Router();

// Generate Payslip
router.post('/payslip/generate', payslipController.generatePayslip);

// Get All Payslips
router.get('/payslip', payslipController.getPayslips);

// Get Payslip by Employee
router.get('/payslip/:employeeId', payslipController.getPayslipByEmployee);

// Print Payslip
router.get('/payslip/print/:id', payslipController.printPayslip);

module.exports = router;