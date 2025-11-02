const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());

const PORT = 2000;
const userRouter = require("./routes/userRouter");
const talentRouter = require("./routes/talentRouter");
app.use("/api/user", userRouter);
app.use("/api/talent", talentRouter);
require("dotenv").config();
mongoose
  .connect("mongodb://localhost:27017/TALENT")
  .then(() => {
    console.log("database connected");
    app.listen(PORT, () => {
      console.log("Server is running", PORT);
    });
  })
  .catch((e) => console.log("Error", e));
