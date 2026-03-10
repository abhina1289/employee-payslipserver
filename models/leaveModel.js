const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    required: true
  },
  month: {
    type: String,
    required: true
  },
  leaveCount: {
    type: Number,
    required: true
  }
});

const Leave = mongoose.model('Leave', leaveSchema);

module.exports = Leave;