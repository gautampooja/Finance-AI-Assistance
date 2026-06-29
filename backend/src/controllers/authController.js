const jwt = require("jsonwebtoken");

const employees = require("../data/employees.json");

exports.login = (req, res) => {

    const { employeeId, password } = req.body;

    const employee = employees.find(
        emp =>
            emp.employeeId === employeeId &&
            emp.password === password
    );

    if (!employee) {

        return res.status(401).json({
            message: "Invalid Credentials"
        });

    }

    const token = jwt.sign(
        {
            employeeId: employee.employeeId,
            name: employee.name
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "2h"
        }
    );

    res.json({
        token,
        employee
    });

};

