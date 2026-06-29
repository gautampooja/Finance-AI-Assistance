const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const controller =
require("../controllers/chatController");

router.post("/", auth, controller.chat);

module.exports = router;