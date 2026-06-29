const payroll =
require("../data/payroll.json");

const simulate =
require("../services/taxService")
.simulateTax;

exports.simulate = (req, res) => {

    const employee = payroll.find(

        p =>
        p.employeeId ===
        req.user.employeeId

    );

    const result = simulate(

        employee.declared80C,

        req.body.additionalInvestment

    );

    res.json(result);

};