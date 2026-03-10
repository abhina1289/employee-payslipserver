const Leave = require('../models/leaveModel');


// Create Leave Record
exports.addLeave = async (req, res) => {
  try {
    const { employeeId, month, leaveCount } = req.body;

    const leave = new Leave({
      employeeId,
      month,
      leaveCount
    });

    await leave.save();

    res.status(201).json({
      message: "Leave record added successfully",
      data: leave
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Leave Records
exports.getLeaves = async (req, res) => {
  try {

    const leaves = await Leave.find();

    res.status(200).json(leaves);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get Leave by Employee ID
exports.getLeaveByEmployee = async (req, res) => {
  try {

    const leave = await Leave.find({ employeeId: req.params.employeeId });

    if (!leave) {
      return res.status(404).json({ message: "Leave record not found" });
    }

    res.status(200).json(leave);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update Leave
exports.updateLeave = async (req, res) => {
  try {

    const updatedLeave = await Leave.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Leave updated successfully",
      data: updatedLeave
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Delete Leave
exports.deleteLeave = async (req, res) => {
  try {

    await Leave.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Leave deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};