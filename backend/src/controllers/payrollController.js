const payroll = require("../data/payroll.json");

exports.getPayroll = (req, res) => {

    const employeePayroll = payroll.find(
        p => p.employeeId === req.user.employeeId
    );

    if (!employeePayroll)
        return res.status(404).json({
            message: "Payroll not found"
        });

    res.json(employeePayroll);

};