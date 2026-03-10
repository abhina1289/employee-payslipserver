const express = require('express');
const app = express();

const employeeRoutes = require('./routes/employeeRoutes');
const payslipRoutes = require('./routes/payslipRoutes');
const leaveRoutes = require('./routes/leaveRoutes');

app.use(express.json());

app.use('/api', employeeRoutes);
app.use('/api', payslipRoutes);
app.use('/api', leaveRoutes);

app.listen(5000, () => {
    console.log("Server running on port 3000");
});