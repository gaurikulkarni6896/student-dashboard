const mongoose = require("mongoose");

require("dotenv").config();

const connectDB = require("../config/db");

const User = require("../models/User");
const Course = require("../models/Course");
const Lesson = require("../models/lesson");
const Progress = require("../models/Progress");

connectDB();

const seedData = async () => {
  try {

    // delete old data

    await User.deleteMany();
    await Course.deleteMany();
    await Lesson.deleteMany();
    await Progress.deleteMany();

    // create users

    const student = await User.create({
      name: "Gauri",
      email: "gauri@gmail.com",
      password: "123456",
      role: "student",
    });

    const mentor = await User.create({
      name: "Mentor User",
      email: "mentor@gmail.com",
      password: "123456",
      role: "mentor",
    });

    // create courses

    const reactCourse = await Course.create({
      title: "React Basics",
      description: "Learn React fundamentals",
    });

    const nodeCourse = await Course.create({
      title: "Node.js API",
      description: "Backend Development",
    });

    // create lessons

    const lesson1 = await Lesson.create({
      title: "Introduction to React",
      courseId: reactCourse._id,
      duration: 20,
    });

    const lesson2 = await Lesson.create({
      title: "React Components",
      courseId: reactCourse._id,
      duration: 35,
    });

    const lesson3 = await Lesson.create({
      title: "Express Basics",
      courseId: nodeCourse._id,
      duration: 40,
    });

    // create progress

    await Progress.create([
      {
        userId: student._id,
        lessonId: lesson1._id,
        completed: true,
        timeSpent: 20,
      },

      {
        userId: student._id,
        lessonId: lesson2._id,
        completed: true,
        timeSpent: 35,
      },

      {
        userId: student._id,
        lessonId: lesson3._id,
        completed: false,
        timeSpent: 10,
      },
    ]);

    console.log("Dummy Data Added");

    process.exit();

  } catch (error) {

    console.log(error);

  }
};

seedData();