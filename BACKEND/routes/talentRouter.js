const express = require("express");
const router = express.Router();

const {
  createTalent,
  getTalent,
  deleteTalent,
  updateTalent,
} = require("../controller/talentController");

router.post("/", createTalent);
router.get("/", getTalent);
router.delete("/:id", deleteTalent);
router.put("/:id", updateTalent);

module.exports = router;
