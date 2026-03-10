const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  employeeName: {
    type: String,
    required: true
  },
  employeeId: {
    type: String,
    required: true,
    unique: true
  },
  designation: {
    type: String,
    required: true
  },
  joiningDate: {
    type: Date,
    required: true
  },
  basicSalary: {
    type: Number,
    required: true
  },
  hraPercent: {
    type: Number,
    required: true
  },
  daPercent: {
    type: Number,
    required: true
  },
  otherAllowancePercent: {
    type: Number,
    default: 0
  },
  esiPercent: {
    type: Number,
    default: 0
  },
  pfPercent: {
    type: Number,
    default: 0
  }
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;