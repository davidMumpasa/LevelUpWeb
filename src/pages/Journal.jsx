import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Plus, Search, Edit, Trash2, Calendar } from "lucide-react";

export default function Journal() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBy, setFilterBy] = useState("all");

  // Sample journal entries
  const [entries, setEntries] = useState([
    {
      id: 1,
      date: "2025-01-05",
      title: "Week in Review - Feeling Accomplished!",
      content: `This week was incredible! Managed to maintain my 8-day streak and finally hit that 100% completion on Thursday. The morning routine is really starting to feel natural now.`,
      gratitude:
        "So grateful for the gentle reminders. They kept me on track without feeling annoying.",
      wins: [
        "Maintained 8-day streak",
        "Exercised 5/7 days",
        "Completed first week of meditation challenge",
      ],
      insights: `Noticed I'm less stressed this week. The meditation is really helping with work anxiety.`,
      nextWeekGoals: [
        "Add one new habit: stretching before bed",
        "Increase meditation to 15 minutes",
        "Focus on evening habits (currently 55%)",
      ],
      mood: "happy",
      energy: 4,
      stress: 2,
      time: "10:45 PM",
    },
    {
      id: 2,
      date: "2024-12-29",
      title: "End of Year Reflection",
      content: `As the year comes to an end, I'm reflecting on how far I've come. Started with just 3 habits and now tracking 12! The consistency has been life-changing.`,
      gratitude:
        "Grateful for my familys support and encouragement throughout this journey.",
      wins: [
        "Completed 365-day challenge",
        "Lost 8kg this year",
        "Read 20 books",
      ],
      insights: `The key to success was starting small and gradually building up. Trying to do everything at once never worked in the past.`,
      nextWeekGoals: [
        "Set new goals for 2025",
        "Add financial tracking habit",
        "Start training for half marathon",
      ],
      mood: "excited",
      energy: 5,
      stress: 1,
      time: "9:30 PM",
    },
    {
      id: 3,
      date: "2024-12-15",
      title: "Struggling with Consistency",
      content: `Had a tough week. Only managed 60% completion rate. Work stress is affecting my evening routine significantly.`,
      gratitude:
        "Grateful that I didnt give up completely. Still showed up even when it was hard.",
      wins: [
        "Maintained morning meditation streak",
        "Communicated better with my team",
      ],
      insights: `Evening habits are hardest when work is stressful. Need to find a way to decompress before starting evening routine.`,
      nextWeekGoals: [
        "Add 5-minute transition ritual after work",
        "Set phone reminder for evening habits",
        "Prepare healthy meals on Sunday",
      ],
      mood: "neutral",
      energy: 3,
      stress: 4,
      time: "11:15 PM",
    },
  ]);

  const [newEntry, setNewEntry] = useState({
    title: "",
    content: "",
    gratitude: "",
    wins: "",
    insights: "",
    nextWeekGoals: "",
    mood: "neutral",
    energy: 3,
    stress: 3,
  });

  const moods = [
    { value: "happy", emoji: "😊", label: "Happy" },
    { value: "excited", emoji: "🤩", label: "Excited" },
    { value: "neutral", emoji: "😐", label: "Neutral" },
    { value: "sad", emoji: "😔", label: "Sad" },
    { value: "stressed", emoji: "😫", label: "Stressed" },
  ];

  const handleCreateEntry = (e) => {
    e.preventDefault();
    const entry = {
      id: entries.length + 1,
      date: new Date().toISOString().split("T")[0],
      ...newEntry,
      wins: newEntry.wins.split("\n").filter((w) => w.trim()),
      nextWeekGoals: newEntry.nextWeekGoals.split("\n").filter((g) => g.trim()),
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setEntries([entry, ...entries]);
    setShowCreateModal(false);
    setNewEntry({
      title: "",
      content: "",
      gratitude: "",
      wins: "",
      insights: "",
      nextWeekGoals: "",
      mood: "neutral",
      energy: 3,
      stress: 3,
    });
  };

  const deleteEntry = (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      setEntries(entries.filter((entry) => entry.id !== id));
    }
  };

  const getMoodEmoji = (mood) => {
    const moodObj = moods.find((m) => m.value === mood);
    return moodObj ? moodObj.emoji : "😐";
  };

  const getStarRating = (value) => {
    return "⭐".repeat(value) + "☆".repeat(5 - value);
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-charcoal mb-2">Journal</h1>
            <p className="text-gray-600">
              Reflect on your journey and track your progress
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300 flex items-center"
          >
            <Plus className="mr-2" size={20} />
            New Entry
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center flex-1 mr-4">
            <Search className="text-gray-400 mr-2" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search entries..."
              className="flex-1 outline-none text-charcoal"
            />
          </div>

          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="all">All Entries</option>
            <option value="thisWeek">This Week</option>
            <option value="thisMonth">This Month</option>
            <option value="lastMonth">Last Month</option>
          </select>
        </div>

        {/* Journal Entries */}
        <div className="space-y-6">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Entry Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center text-gray-500 text-sm mb-2">
                    <Calendar size={16} className="mr-2" />
                    <span className="font-semibold">
                      {new Date(entry.date).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="ml-4 text-gray-400">{entry.time}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal mb-3">
                    {entry.title}
                  </h2>
                </div>

                <div className="flex space-x-2">
                  <button className="text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors">
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-accent hover:bg-accent/10 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {/* Entry Content */}
              <div className="prose max-w-none mb-4">
                <p className="text-charcoal leading-relaxed whitespace-pre-line">
                  {entry.content}
                </p>
              </div>

              {/* Gratitude */}
              {entry.gratitude && (
                <div className="bg-mint/20 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-charcoal mb-2 flex items-center">
                    <span className="text-2xl mr-2">💚</span>
                    Gratitude:
                  </p>
                  <p className="text-charcoal">{entry.gratitude}</p>
                </div>
              )}
              {/* Wins */}
              {entry.wins && entry.wins.length > 0 && (
                <div className="bg-sunrise/20 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-charcoal mb-2 flex items-center">
                    <span className="text-2xl mr-2">🏆</span>
                    Wins:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {entry.wins.map((win, index) => (
                      <li key={index} className="text-charcoal">
                        {win}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Insights */}
              {entry.insights && (
                <div className="bg-lavender/30 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-charcoal mb-2 flex items-center">
                    <span className="text-2xl mr-2">📈</span>
                    Insights:
                  </p>
                  <p className="text-charcoal">{entry.insights}</p>
                </div>
              )}

              {/* Next Week Goals */}
              {entry.nextWeekGoals && entry.nextWeekGoals.length > 0 && (
                <div className="bg-secondary/20 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-charcoal mb-2 flex items-center">
                    <span className="text-2xl mr-2">🎯</span>
                    Next Week Goals:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {entry.nextWeekGoals.map((goal, index) => (
                      <li key={index} className="text-charcoal">
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Mood, Energy, Stress */}
              <div className="flex items-center space-x-8 pt-4 border-t border-gray-200">
                <div className="flex items-center">
                  <span className="text-sm text-gray-600 mr-2">Mood:</span>
                  <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-gray-600 mr-2">Energy:</span>
                  <span className="text-lg">{getStarRating(entry.energy)}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-gray-600 mr-2">Stress:</span>
                  <span className="text-lg">{getStarRating(entry.stress)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-8">
          <button className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-bold hover:bg-primary hover:text-white transition-all duration-300">
            Load More Entries
          </button>
        </div>
      </div>

      {/* Create Entry Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-8">
            <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-3xl font-bold text-charcoal">
                New Journal Entry
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-500 hover:text-charcoal"
              >
                <Plus className="rotate-45" size={24} />
              </button>
            </div>

            <form onSubmit={handleCreateEntry} className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Entry Title *
                </label>
                <input
                  type="text"
                  value={newEntry.title}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, title: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Give your entry a title..."
                  required
                />
              </div>

              {/* Main Content */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  What's on your mind? *
                </label>
                <textarea
                  value={newEntry.content}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, content: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="6"
                  placeholder="Write about your day, thoughts, feelings..."
                  required
                />
              </div>

              {/* Gratitude */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  💚 Gratitude
                </label>
                <textarea
                  value={newEntry.gratitude}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, gratitude: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="2"
                  placeholder="What are you grateful for today?"
                />
              </div>

              {/* Wins */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  🏆 Today's Wins (one per line)
                </label>
                <textarea
                  value={newEntry.wins}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, wins: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="3"
                  placeholder="List your wins and accomplishments..."
                />
              </div>

              {/* Insights */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  📈 Insights
                </label>
                <textarea
                  value={newEntry.insights}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, insights: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="3"
                  placeholder="What did you learn? Any patterns or observations?"
                />
              </div>

              {/* Next Goals */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  🎯 Tomorrow's Intentions (one per line)
                </label>
                <textarea
                  value={newEntry.nextWeekGoals}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, nextWeekGoals: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                  rows="3"
                  placeholder="What do you want to focus on?"
                />
              </div>

              {/* Mood Selection */}
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  How are you feeling?
                </label>
                <div className="flex space-x-3">
                  {moods.map((mood) => (
                    <button
                      key={mood.value}
                      type="button"
                      onClick={() =>
                        setNewEntry({ ...newEntry, mood: mood.value })
                      }
                      className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                        newEntry.mood === mood.value
                          ? "border-primary bg-primary/10"
                          : "border-gray-300 hover:border-primary/50"
                      }`}
                    >
                      <div className="text-4xl mb-2">{mood.emoji}</div>
                      <div className="text-sm font-semibold text-charcoal">
                        {mood.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Energy and Stress Sliders */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Energy Level: {newEntry.energy}/5
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={newEntry.energy}
                    onChange={(e) =>
                      setNewEntry({
                        ...newEntry,
                        energy: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Stress Level: {newEntry.stress}/5
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={newEntry.stress}
                    onChange={(e) =>
                      setNewEntry({
                        ...newEntry,
                        stress: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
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
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
