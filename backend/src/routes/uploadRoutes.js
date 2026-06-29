const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const auth = require("../middleware/authMiddleware");

const controller =
require("../controllers/uploadController");

router.post(
    "/",
    auth,
    upload.single("file"),
    controller.uploadPayslip
);

module.exports = router;