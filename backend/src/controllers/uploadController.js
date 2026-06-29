const extractPayslip =
require("../services/ocrService").extractPayslip;

exports.uploadPayslip = async (req, res) => {

    const data = await extractPayslip(req.file.path);

    res.json({

        message: "Upload successful",

        file: req.file.filename,

        extractedData: data

    });

};