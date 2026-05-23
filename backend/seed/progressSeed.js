const mongoose = require("mongoose");

require("dotenv").config();

const connectDB = require("../config/db");

const User = require("../models/User");
const Lesson = require("../models/lesson");
const Progress = require("../models/Progress");

connectDB();

const seedProgress = async () => {
  try {
    // remove old progress
    await Progress.deleteMany();

    // get first user
    const user = await User.findOne();

    // get lessons
    const lessons = await Lesson.find();

    if (!user || lessons.length === 0) {
      console.log(
        "Please create user and lessons first"
      );

      process.exit();
    }

    // insert progress data
    await Progress.create([
      {
        userId: user._id,
        lessonId: lessons[0]._id,
        completed: true,
        timeSpent: 25,
      },

      {
        userId: user._id,
        lessonId: lessons[1]._id,
        completed: true,
        timeSpent: 40,
      },
    ]);

    console.log("Progress Seed Added");

    process.exit();
  } catch (error) {
    console.log(error);
  }
};

seedProgress();