import React from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const weekData = [
    { day: "Mon", percentage: 80 },
    { day: "Tue", percentage: 90 },
    { day: "Wed", percentage: 60 },
    { day: "Thu", percentage: 100 },
    { day: "Fri", percentage: 85 },
    { day: "Sat", percentage: 70 },
    { day: "Sun", percentage: 95 },
  ];

  const topHabits = [
    { icon: "💧", name: "Drink water", completion: "100% (7/7 days)" },
    { icon: "🧘", name: "Meditation", completion: "85% (6/7 days)" },
    { icon: "🏃", name: "Exercise", completion: "71% (5/7 days)" },
  ];

  const insights = [
    { icon: "💡", text: "You're most consistent with morning habits" },
    { icon: "📉", text: "Evening habits need attention (55% rate)" },
    { icon: "⏰", text: "Best performance time: 7-9 AM" },
    { icon: "🎯", text: "Recommendation: Add evening reminder" },
  ];

  const getColorClass = (percentage) => {
    if (percentage >= 80) return "bg-primary";
    if (percentage >= 60) return "bg-secondary";
    return "bg-gray-300";
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-8 mb-8 shadow-lg">
          <h1 className="text-4xl font-bold mb-2">WEEKLY REVIEW - Dec 11-17</h1>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-gray-500 text-sm mb-2">Total Habits Completed</p>
            <p className="text-3xl font-bold text-charcoal">32/42</p>
            <p className="text-primary font-semibold">76%</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-gray-500 text-sm mb-2">Current Streak</p>
            <p className="text-3xl font-bold text-charcoal flex items-center">
              8 days <span className="ml-2">🔥</span>
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-gray-500 text-sm mb-2">XP Earned</p>
            <p className="text-3xl font-bold text-charcoal">450</p>
            <p className="text-mint font-semibold">+100 from last week</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-gray-500 text-sm mb-2">Level Progress</p>
            <p className="text-3xl font-bold text-charcoal">Level 3 → 4</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{ width: "75%" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Weekly Calendar (Heat Map) */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold text-charcoal mb-6">
            Weekly Calendar (Heat Map)
          </h2>
          <div className="grid grid-cols-7 gap-4">
            {weekData.map((day, index) => (
              <div key={index} className="text-center">
                <div
                  className={`${getColorClass(
                    day.percentage
                  )} h-24 rounded-lg mb-2 flex items-center justify-center text-white font-bold text-lg`}
                >
                  {day.percentage}%
                </div>
                <p className="text-sm font-semibold text-charcoal">{day.day}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performing Habits */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-charcoal mb-6">
              Top Performing Habits
            </h2>
            <div className="space-y-4">
              {topHabits.map((habit, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-cream rounded-lg"
                >
                  <span className="text-3xl mr-4">{habit.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-charcoal">
                      {index + 1}. {habit.name}
                    </p>
                    <p className="text-sm text-gray-500">{habit.completion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights & Patterns */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-charcoal mb-6">
              Insights & Patterns
            </h2>
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className="flex items-start p-4 bg-lavender/30 rounded-lg"
                >
                  <span className="text-2xl mr-3">{insight.icon}</span>
                  <p className="text-charcoal">{insight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300">
            📊 View Detailed Analytics
          </button>
          <button className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-bold hover:bg-primary hover:text-white transition-all duration-300">
            📥 Export Report
          </button>
        </div>
      </div>
    </div>
  );
}
