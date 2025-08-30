const express = require("express");
const fetchBoardController = require("../controller/fetchBoard");
const router = express.Router();

router.get('/fetchBoard', fetchBoardController.fetchBoard);

module.exports = router;