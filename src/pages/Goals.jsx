import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { X, Plus, Edit, Trash2, Calendar, Target } from "lucide-react";

export default function Goals() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [sortBy, setSortBy] = useState("date");
  const [filterBy, setFilterBy] = useState("all");

  // Sample goals data
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Lose 10 kg in 3 months",
      description:
        "Get healthier and more fit through consistent exercise and proper nutrition.",
      category: "Physical Health",
      startDate: "2024-12-01",
      targetDate: "2025-03-01",
      progress: 45,
      status: "InProgress",
      linkedHabits: ["🏃 Exercise", "🥗 Healthy eating"],
      milestones: [
        { id: 1, title: "Lose 3kg", completed: true, date: "2024-12-15" },
        { id: 2, title: "Lose 5kg", completed: true, date: "2024-12-30" },
        { id: 3, title: "Lose 8kg", completed: false, date: "2025-01-30" },
        {
          id: 4,
          title: "Reach target 10kg",
          completed: false,
          date: "2025-03-01",
        },
      ],
    },
    {
      id: 2,
      title: "Read 24 books this year",
      description:
        "Expand knowledge and improve reading habit by reading 2 books per month.",
      category: "Learning",
      startDate: "2025-01-01",
      targetDate: "2025-12-31",
      progress: 33,
      status: "InProgress",
      linkedHabits: ["📖 Read 20 minutes daily"],
      milestones: [
        {
          id: 1,
          title: "Read 6 books (Q1)",
          completed: true,
          date: "2025-03-31",
        },
        {
          id: 2,
          title: "Read 12 books (Q2)",
          completed: false,
          date: "2025-06-30",
        },
        {
          id: 3,
          title: "Read 18 books (Q3)",
          completed: false,
          date: "2025-09-30",
        },
        {
          id: 4,
          title: "Read 24 books (Q4)",
          completed: false,
          date: "2025-12-31",
        },
      ],
    },
    {
      id: 3,
      title: "30-day meditation challenge",
      description:
        "Build a consistent meditation practice for mental clarity and stress reduction.",
      category: "Mental Wellness",
      startDate: "2024-11-20",
      targetDate: "2024-12-20",
      progress: 80,
      status: "InProgress",
      linkedHabits: ["🧘 10-min meditation"],
      milestones: [
        {
          id: 1,
          title: "Complete 7 days",
          completed: true,
          date: "2024-11-27",
        },
        {
          id: 2,
          title: "Complete 14 days",
          completed: true,
          date: "2024-12-04",
        },
        {
          id: 3,
          title: "Complete 21 days",
          completed: true,
          date: "2024-12-11",
        },
        {
          id: 4,
          title: "Complete 30 days",
          completed: false,
          date: "2024-12-20",
        },
      ],
    },
  ]);

  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "Physical Health",
    startDate: "",
    targetDate: "",
    milestones: [],
  });

  const [newMilestone, setNewMilestone] = useState({ title: "", date: "" });

  const categories = [
    "Physical Health",
    "Mental Wellness",
    "Productivity",
    "Learning",
    "Social",
    "Financial",
  ];

  const handleCreateGoal = (e) => {
    e.preventDefault();
    const goal = {
      id: goals.length + 1,
      ...newGoal,
      progress: 0,
      status: "InProgress",
      linkedHabits: [],
      milestones: newGoal.milestones.map((m, idx) => ({
        id: idx + 1,
        ...m,
        completed: false,
      })),
    };
    setGoals([...goals, goal]);
    setShowCreateModal(false);
    setNewGoal({
      title: "",
      description: "",
      category: "Physical Health",
      startDate: "",
      targetDate: "",
      milestones: [],
    });
  };

  const addMilestone = () => {
    if (newMilestone.title && newMilestone.date) {
      setNewGoal({
        ...newGoal,
        milestones: [...newGoal.milestones, newMilestone],
      });
      setNewMilestone({ title: "", date: "" });
    }
  };

  const removeMilestone = (index) => {
    setNewGoal({
      ...newGoal,
      milestones: newGoal.milestones.filter((_, i) => i !== index),
    });
  };

  const deleteGoal = (id) => {
    if (window.confirm("Are you sure you want to delete this goal?")) {
      setGoals(goals.filter((goal) => goal.id !== id));
    }
  };

  const getProgressColor = (progress) => {
    if (progress < 30) return "bg-accent";
    if (progress < 70) return "bg-sunrise";
    return "bg-primary";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      "Physical Health": "💪",
      "Mental Wellness": "🧘",
      Productivity: "💼",
      Learning: "📚",
      Social: "👥",
      Financial: "💰",
    };
    return icons[category] || "🎯";
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-charcoal mb-2">
              Goals Management
            </h1>
            <p className="text-gray-600">
              Track your long-term objectives and milestones
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300 flex items-center"
          >
            <Plus className="mr-2" size={20} />
            Create New Goal
          </button>
        </div>

        {/* Filters and Sort */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-semibold text-charcoal">
              Filter:
            </label>
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="all">All Goals</option>
              <option value="InProgress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Abandoned">Abandoned</option>
            </select>
          </div>

          <div className="flex items-center space-x-4">
            <label className="text-sm font-semibold text-charcoal">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="date">Target Date</option>
              <option value="progress">Progress</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        {/* Active Goals Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-6 mb-6 shadow-md">
          <h2 className="text-3xl font-bold">
            🎯 ACTIVE GOALS ({goals.length})
          </h2>
        </div>

        {/* Goals List */}
        <div className="space-y-6">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start flex-1">
                  <span className="text-4xl mr-4">
                    {getCategoryIcon(goal.category)}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-charcoal mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{goal.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        Started: {new Date(goal.startDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <Target size={16} className="mr-1" />
                        Target: {new Date(goal.targetDate).toLocaleDateString()}
                      </span>
                      <span className="bg-lavender text-charcoal px-3 py-1 rounded-full font-semibold">
                        {goal.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedGoal(goal)}
                    className="text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="text-accent hover:bg-accent/10 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-charcoal">
                    Progress
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {goal.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${getProgressColor(
                      goal.progress
                    )} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Linked Habits */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-charcoal mb-2">
                  Linked Habits:
                </p>
                <div className="flex flex-wrap gap-2">
                  {goal.linkedHabits.map((habit, index) => (
                    <span
                      key={index}
                      className="bg-mint text-charcoal px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {habit}
                    </span>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div>
                <p className="text-sm font-semibold text-charcoal mb-3">
                  Milestones:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goal.milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className={`flex items-center p-3 rounded-lg ${
                        milestone.completed ? "bg-mint/30" : "bg-gray-100"
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full mr-3 flex items-center justify-center ${
                          milestone.completed
                            ? "bg-primary"
                            : "border-2 border-gray-400"
                        }`}
                      >
                        {milestone.completed && (
                          <span className="text-white text-sm">✓</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            milestone.completed
                              ? "text-charcoal line-through"
                              : "text-charcoal"
                          }`}
                        >
                          {milestone.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(milestone.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-4">
                <button className="flex-1 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  View Details
                </button>
                <button className="flex-1 bg-secondary text-white px-4 py-2 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
                  Update Progress
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Goal Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-charcoal">
                Create New Goal
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-500 hover:text-charcoal"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="p-6">
              {/* Goal Title */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Goal Title *
                </label>
                <input
                  type="text"
                  value={newGoal.title}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, title: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="e.g., Run a half marathon"
                  required
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Description
                </label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, description: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="3"
                  placeholder="Describe your goal and why it matters..."
                />
              </div>

              {/* Category */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Category
                </label>
                <select
                  value={newGoal.category}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, category: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={newGoal.startDate}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, startDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Target Date *
                  </label>
                  <input
                    type="date"
                    value={newGoal.targetDate}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, targetDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    required
                  />
                </div>
              </div>

              {/* Milestones */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Milestones
                </label>
                <div className="space-y-2 mb-3">
                  {newGoal.milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className="flex items-center bg-gray-100 p-3 rounded-lg"
                    >
                      <span className="flex-1 text-charcoal">
                        {milestone.title} -{" "}
                        {new Date(milestone.date).toLocaleDateString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeMilestone(index)}
                        className="text-accent hover:text-accent/70"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMilestone.title}
                    onChange={(e) =>
                      setNewMilestone({
                        ...newMilestone,
                        title: e.target.value,
                      })
                    }
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    placeholder="Milestone title"
                  />
                  <input
                    type="date"
                    value={newMilestone.date}
                    onChange={(e) =>
                      setNewMilestone({ ...newMilestone, date: e.target.value })
                    }
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                  <button
                    type="button"
                    onClick={addMilestone}
                    className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary/90"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-200 text-charcoal px-6 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
