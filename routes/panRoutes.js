const express = require("express");
const router = express.Router();
const { verifyPan } = require("../controllers/panController");

// POST /api/v1/pan/verify
router.post("/verify", verifyPan);

module.exports = router;