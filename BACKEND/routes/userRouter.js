const express = require("express");
const router = express.Router();

const {
  createUser,
  loginUser,
  getUser,
  logoutUser,
} = require("../controller/userController");

router.post("/", createUser);
router.get("/", getUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

module.exports = router;
