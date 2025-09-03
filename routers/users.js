const express = require("express");
const router = express.Router();
const userController = require("../controllers/users");
const { verify } = require("../auth");

// Public routes
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

// Protected routes
router.get("/profile", verify, userController.getProfile);
router.put("/updateProfile", verify, userController.updateProfile);

module.exports = router;
