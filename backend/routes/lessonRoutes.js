const express = require("express");

const router = express.Router();

const Lesson = require("../models/lesson");

router.get("/", async (req, res) => {
  const lessons = await Lesson.find();

  res.json(lessons);
});

module.exports = router;