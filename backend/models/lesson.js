const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  title: String,

  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },

  duration: Number,
});

module.exports = mongoose.model(
  "Lesson",
  lessonSchema
);