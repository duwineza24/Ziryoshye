const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "3d" });
};

const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(401).json({
        message: "user already exist!!",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const user = new User({ username, email, password: hashPassword });
    await user.save();
    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (e) {
    res.status(404).json({
      message: ("Error", e),
    });
  }
};
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(404).json({
        message: "user does not exist",
      });
    }
    const validPassword = await bcrypt.compare(password, userExist.password);
    if (!validPassword) {
      return res.status(404).json({
        message: "invalid password or username",
      });
    }
    const token = generateToken(userExist._id);
    res.json({
      message: "logged in",
      token,
      user: {
        id: userExist._id,
        email: userExist.email,
        password: userExist.password,
      },
    });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
module.exports = { createUser, loginUser, getUser, logoutUser };
