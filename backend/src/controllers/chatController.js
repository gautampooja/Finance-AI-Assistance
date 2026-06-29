const payroll =
require("../data/payroll.json");

const promptBuilder =
require("../prompts/payrollPrompt");

const askAI =
require("../services/aiService").askAI;

exports.chat = async (req, res) => {

    const employeePayroll =
        payroll.find(
            p =>
            p.employeeId ===
            req.user.employeeId
        );

    const question = req.body.question;

    const prompt = promptBuilder(

        employeePayroll,

        employeePayroll,

        question

    );

    const answer = await askAI(prompt);

    res.json({

        answer

    });

};