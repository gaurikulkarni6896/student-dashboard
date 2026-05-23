import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const statsResponse = await axios.get(
        "http://localhost:5001/api/dashboard/stats"
      );

      const chartResponse = await axios.get(
        "http://localhost:5001/api/dashboard/chart"
      );

      setStats(statsResponse.data);

      setChartData(chartResponse.data);

    } catch (error) {
      console.log(error);
    }
  };

  const pieData = [
    {
      name: "Completed",
      value: 60
    },
    {
      name: "Pending",
      value: 40
    }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Dashboard</h1>

      <h2>Completed Lessons</h2>
      <p>{stats.completedLessons}</p>

      <h2>Total Courses</h2>
      <p>{stats.totalCourses}</p>

      <h2>Time Spent</h2>
      <p>{stats.timeSpent}</p>

      <h2>Progress</h2>
      <p>{stats.progress}</p>

      <h2>Pie Chart</h2>

      <PieChart width={300} height={300}>
        <Pie
  data={pieData}
  dataKey="value"
  cx="50%"
  cy="50%"
  outerRadius={100}
>
  <Cell fill="#00C49F" />

  <Cell fill="#FF8042" />
</Pie>

        <Tooltip />
      </PieChart>

      <h2>Learning Trend</h2>

      <LineChart
        width={500}
        height={300}
        data={chartData}
      >
        <Line
          type="monotone"
          dataKey="hours"
        />

        <CartesianGrid stroke="#ccc" />

        <XAxis dataKey="day" />

        <YAxis />

        <Tooltip />
      </LineChart>
    </div>
  );
}

export default Dashboard;