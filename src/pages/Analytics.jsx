import React, { useState } from "react";
import Navbar from "../components/Navbar";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("7days");

  // Sample data for completion trend
  const completionTrendData = [
    { day: "Mon", completion: 80 },
    { day: "Tue", completion: 90 },
    { day: "Wed", completion: 60 },
    { day: "Thu", completion: 100 },
    { day: "Fri", completion: 85 },
    { day: "Sat", completion: 70 },
    { day: "Sun", completion: 95 },
  ];

  // Sample data for habits by category
  const categoryData = [
    { name: "Physical", value: 40, color: "#FF7F7F" },
    { name: "Mental", value: 30, color: "#E6E6FA" },
    { name: "Productivity", value: 20, color: "#87CEEB" },
    { name: "Social", value: 10, color: "#FFB366" },
  ];

  // Sample data for habit performance
  const habitPerformanceData = [
    { habit: "Water", completion: 100 },
    { habit: "Meditation", completion: 85 },
    { habit: "Exercise", completion: 71 },
    { habit: "Reading", completion: 60 },
    { habit: "Sleep", completion: 50 },
  ];

  // GitHub-style contribution data (simplified)
  const generateYearData = () => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return months.map((month) => ({
      month,
      weeks: Array.from({ length: 4 }, () =>
        Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
      ),
    }));
  };

  const yearData = generateYearData();

  const getIntensityColor = (value) => {
    if (value === 0) return "bg-gray-200";
    if (value === 1) return "bg-mint/30";
    if (value === 2) return "bg-mint/50";
    if (value === 3) return "bg-primary/70";
    return "bg-primary";
  };

  const periodOptions = [
    { value: "7days", label: "Last 7 Days" },
    { value: "30days", label: "Last 30 Days" },
    { value: "90days", label: "Last 90 Days" },
    { value: "all", label: "All Time" },
  ];

  // Stats cards data
  const statsCards = [
    {
      title: "Total Habits Tracked",
      value: "12",
      change: "+2 this month",
      icon: "📋",
      color: "from-primary to-mint",
    },
    {
      title: "Average Completion",
      value: "76%",
      change: "+5% from last week",
      icon: "📈",
      color: "from-secondary to-primary",
    },
    {
      title: "Current Streak",
      value: "8 days",
      change: "Best: 21 days",
      icon: "🔥",
      color: "from-accent to-sunrise",
    },
    {
      title: "Total XP Earned",
      value: "2,450",
      change: "Level 3",
      icon: "⭐",
      color: "from-sunrise to-accent",
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-charcoal mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600">
            Deep insights into your habits and progress
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex justify-end mb-6">
          <div className="bg-white rounded-lg shadow-md p-1 flex space-x-1">
            {periodOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedPeriod(option.value)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  selectedPeriod === option.value
                    ? "bg-primary text-white"
                    : "text-charcoal hover:bg-gray-100"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`bg-gradient-to-r ${card.color} h-2`}></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-4xl">{card.icon}</span>
                </div>
                <p className="text-gray-500 text-sm mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-charcoal mb-1">
                  {card.value}
                </p>
                <p className="text-sm text-primary font-semibold">
                  {card.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row 1: Completion Trend + Category Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Completion Trend Line Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-charcoal mb-6">
              Completion Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={completionTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#4A4A4A" />
                <YAxis stroke="#4A4A4A" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="completion"
                  stroke="#8FBC8F"
                  strokeWidth={3}
                  dot={{ fill: "#8FBC8F", r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Completion %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Habits by Category Pie Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-charcoal mb-6">
              Habits by Category
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center">
                  <div
                    className="w-4 h-4 rounded mr-2"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm text-charcoal">
                    {category.name}: {category.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Habit Performance Bar Chart */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-charcoal mb-6">
            Habit Performance
          </h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={habitPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="habit" stroke="#4A4A4A" />
              <YAxis stroke="#4A4A4A" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar
                dataKey="completion"
                fill="#87CEEB"
                radius={[8, 8, 0, 0]}
                name="Completion %"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Streak Calendar (GitHub-style) */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-charcoal mb-6">
            Yearly Streak Calendar (GitHub-style)
          </h2>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Month labels */}
              <div className="flex mb-2">
                {yearData.map((month, index) => (
                  <div
                    key={index}
                    className="text-xs text-gray-500 mr-2"
                    style={{ width: "100px" }}
                  >
                    {month.month}
                  </div>
                ))}
              </div>

              {/* Contribution grid */}
              <div className="flex">
                {yearData.map((month, monthIndex) => (
                  <div key={monthIndex} className="mr-2">
                    {month.weeks.map((week, weekIndex) => (
                      <div key={weekIndex} className="flex mb-1">
                        {week.map((day, dayIndex) => (
                          <div
                            key={dayIndex}
                            className={`w-3 h-3 mr-1 rounded-sm ${getIntensityColor(
                              day
                            )}`}
                            title={`${month.month} - Week ${
                              weekIndex + 1
                            } - Day ${dayIndex + 1}`}
                          ></div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center mt-4 space-x-2 text-xs text-gray-500">
                <span>Less</span>
                <div className="w-3 h-3 bg-gray-200 rounded-sm"></div>
                <div className="w-3 h-3 bg-mint/30 rounded-sm"></div>
                <div className="w-3 h-3 bg-mint/50 rounded-sm"></div>
                <div className="w-3 h-3 bg-primary/70 rounded-sm"></div>
                <div className="w-3 h-3 bg-primary rounded-sm"></div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Insights Section */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">💡 Key Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-3xl mr-3">🌅</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">
                    Best Performance Time
                  </h3>
                  <p className="text-white/90">
                    You complete 85% of habits between 7-9 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-3xl mr-3">📈</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Improvement Trend</h3>
                  <p className="text-white/90">
                    +15% completion rate vs last month
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-3xl mr-3">⚠️</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Needs Attention</h3>
                  <p className="text-white/90">
                    Evening habits have 55% completion rate
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-start">
                <span className="text-3xl mr-3">🎯</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Recommendation</h3>
                  <p className="text-white/90">
                    Add evening reminders to boost consistency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="flex justify-center space-x-4 mt-8">
          <button className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-bold hover:bg-primary hover:text-white transition-all duration-300 flex items-center">
            <span className="mr-2">📥</span>
            Export as PDF
          </button>
          <button className="bg-white text-secondary border-2 border-secondary px-8 py-3 rounded-lg font-bold hover:bg-secondary hover:text-white transition-all duration-300 flex items-center">
            <span className="mr-2">📊</span>
            Export as CSV
          </button>
          <button className="bg-white text-accent border-2 border-accent px-8 py-3 rounded-lg font-bold hover:bg-accent hover:text-white transition-all duration-300 flex items-center">
            <span className="mr-2">📧</span>
            Email Report
          </button>
        </div>
      </div>
    </div>
  );
}
