const Employee = require('../models/employeeModel');
const Leave = require('../models/leaveModel');
const Payslip = require('../models/payslipModel');


// Generate Payslip
exports.generatePayslip = async (req, res) => {

  try {

    const { employeeId, month } = req.body;

    const employee = await Employee.findOne({ employeeId });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const leaveRecord = await Leave.findOne({ employeeId, month });

    const leaveCount = leaveRecord ? leaveRecord.leaveCount : 0;

    const basic = employee.basicSalary;

    const hra = (basic * employee.hraPercent) / 100;
    const da = (basic * employee.daPercent) / 100;
    const otherAllowance = (basic * employee.otherAllowancePercent) / 100;

    const esi = (basic * employee.esiPercent) / 100;
    const pf = (basic * employee.pfPercent) / 100;

    const dailySalary = basic / 30;
    const leaveDeduction = dailySalary * leaveCount;

    const netSalary =
      basic + hra + da + otherAllowance - esi - pf - leaveDeduction;

    const payslip = new Payslip({
      employeeId,
      month,
      basicSalary: basic,
      hraAmount: hra,
      daAmount: da,
      otherAllowance: otherAllowance,
      esiDeduction: esi,
      pfDeduction: pf,
      leaveDeduction: leaveDeduction,
      netSalary
    });

    await payslip.save();

    res.status(201).json({
      message: "Payslip generated successfully",
      data: payslip
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Get All Payslips
exports.getPayslips = async (req, res) => {
  try {

    const payslips = await Payslip.find();

    res.status(200).json(payslips);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Get Payslip by Employee
exports.getPayslipByEmployee = async (req, res) => {
  try {

    const payslip = await Payslip.find({ employeeId: req.params.employeeId });

    res.status(200).json(payslip);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Delete Payslip
exports.deletePayslip = async (req, res) => {
  try {

    await Payslip.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Payslip deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};