const Progress = require("../models/Progress");

exports.getStats = async (req, res) => {
  try {
    const completedLessons =
      await Progress.countDocuments({
        completed: true,
      });

    const totalTime = await Progress.aggregate([
      {
        $group: {
          _id: null,
          total: {
            $sum: "$timeSpent",
          },
        },
      },
    ]);

    res.json({
      completedLessons,
      totalCourses: 1,
      timeSpent:
        totalTime[0]?.total || 0,
      progress: "70%",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getChartData = async (req, res) => {
  res.json([
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 3 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 1 },
    { day: "Fri", hours: 5 },
  ]);
};