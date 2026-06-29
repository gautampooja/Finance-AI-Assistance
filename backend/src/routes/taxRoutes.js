const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const controller =
require("../controllers/taxController");

router.post(

    "/simulate",

    auth,

    controller.simulate

);

module.exports = router;