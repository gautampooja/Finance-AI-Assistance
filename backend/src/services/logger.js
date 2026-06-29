const fs = require("fs");

exports.log = (action, user) => {

    fs.appendFileSync(

        "src/logs/audit.log",

`${new Date().toISOString()}
${user.employeeId}
${action}

`

    );

};