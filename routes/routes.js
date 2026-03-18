// Route definitions
const express = require("express");
const router = express.Router();

const { publishNotification } = require("../controllers/notificationController");

router.post("/publisher", publishNotification);

module.exports = router;