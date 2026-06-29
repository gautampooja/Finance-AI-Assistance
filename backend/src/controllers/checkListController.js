const payroll =
require("../data/payroll.json");

exports.getChecklist = (req, res) => {

    const employee = payroll.find(

        p =>
        p.employeeId ===
        req.user.employeeId

    );

    const pending = [];

    if (employee.submittedProof < 150000)

        pending.push(

            "PPF",

            "ELSS",

            "Life Insurance"

        );

    res.json({

        pendingDocuments: pending

    });

};