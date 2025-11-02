const Talent = require("../models/talent");

const createTalent = async (req, res) => {
  try {
    const { image, category, description } = req.body;
    const talent = new Talent({ image, category, description });
    await talent.save();
    res.status(201).json({
      message: "created",
    });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const getTalent = async (req, res) => {
  try {
    const talents = await Talent.find();
    res.status(200).json(talents);
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const deleteTalent = async (req, res) => {
  try {
    const { id } = req.params;
    await Talent.findByIdAndDelete(id);
    res.status(200).json({ message: "Talent deleted successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const updateTalent = async (req, res) => {
  try {
    const { id } = req.params;
    const { image, category, description } = req.body;
    await Talent.findByIdAndUpdate(id, { image, category, description });
    res.status(200).json({ message: "Talent updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
module.exports = { createTalent, getTalent, deleteTalent, updateTalent };
