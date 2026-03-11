const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customerController");

router.get("/", customerController.getHomePage);
router.get("/product/:slug", customerController.getProductDetail);

module.exports = router;