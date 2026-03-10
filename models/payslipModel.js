const mongoose = require('mongoose');

const payslipSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    required: true
  },
  month: {
    type: String,
    required: true
  },
  basicSalary: {
    type: Number,
    required: true
  },
  hraAmount: {
    type: Number
  },
  daAmount: {
    type: Number
  },
  otherAllowance: {
    type: Number
  },
  esiDeduction: {
    type: Number
  },
  pfDeduction: {
    type: Number
  },
  leaveDeduction: {
    type: Number
  },
  netSalary: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Payslip = mongoose.model('Payslip', payslipSchema);

module.exports = Payslip;