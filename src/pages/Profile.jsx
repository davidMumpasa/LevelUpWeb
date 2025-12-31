import React, { useState, useRef } from "react";
import {
  User,
  Mail,
  Calendar,
  Award,
  TrendingUp,
  Settings,
  LogOut,
  Camera,
} from "lucide-react";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const fileInputRef = useRef(null);
  const [profileData, setProfileData] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    joinDate: "Jan 15, 2025",
    timezone: "GMT+2 (South Africa)",
    notifications: {
      email: true,
      push: true,
      weekly: true,
    },
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const stats = {
    totalXP: 2450,
    currentLevel: 4,
    streakRecord: 24,
    currentStreak: 8,
    totalHabits: 12,
    completedGoals: 5,
    daysActive: 45,
  };

  const achievements = [
    { icon: "🔥", name: "Week Warrior", desc: "7-day streak", unlocked: true },
    {
      icon: "💪",
      name: "Consistency King",
      desc: "30-day streak",
      unlocked: false,
    },
    {
      icon: "🎯",
      name: "Goal Crusher",
      desc: "Complete 5 goals",
      unlocked: true,
    },
    { icon: "📚", name: "Bookworm", desc: "Read 10 books", unlocked: true },
    {
      icon: "🧘",
      name: "Zen Master",
      desc: "50 meditation sessions",
      unlocked: false,
    },
    {
      icon: "🏃",
      name: "Marathon Ready",
      desc: "Run 100km total",
      unlocked: false,
    },
  ];

  const recentActivity = [
    {
      date: "Dec 17",
      action: "Completed meditation challenge milestone",
      xp: 50,
    },
    { date: "Dec 15", action: "Reached Level 4", xp: 100 },
    { date: "Dec 14", action: 'Earned "Goal Crusher" achievement', xp: 75 },
    { date: "Dec 10", action: "7-day streak milestone", xp: 50 },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-cream via-white to-lavender p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Profile Picture */}
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover shadow-lg"
                  />
                ) : (
                  <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-lg">
                    SJ
                  </div>
                )}
                <button
                  onClick={triggerFileInput}
                  className="absolute bottom-0 right-0 bg-accent text-white p-2 rounded-full shadow-lg hover:bg-opacity-90 transition"
                >
                  <Camera size={20} />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold text-charcoal mb-2">
                  {profileData.name}
                </h1>
                <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2 mb-2">
                  <Mail size={16} />
                  {profileData.email}
                </p>
                <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2">
                  <Calendar size={16} />
                  Member since {profileData.joinDate}
                </p>
              </div>

              {/* Level Badge */}
              <div className="bg-gradient-to-br from-sunrise to-accent text-white rounded-2xl p-6 text-center shadow-lg">
                <div className="text-5xl font-bold mb-1">
                  Level {stats.currentLevel}
                </div>
                <div className="text-sm opacity-90">{stats.totalXP} XP</div>
                <div className="mt-2 text-xs">
                  <TrendingUp size={16} className="inline mr-1" />
                  Rising Star
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-lg mb-6">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex-1 py-4 px-6 font-semibold transition ${
                  activeTab === "overview"
                    ? "border-b-4 border-primary text-primary"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("achievements")}
                className={`flex-1 py-4 px-6 font-semibold transition ${
                  activeTab === "achievements"
                    ? "border-b-4 border-primary text-primary"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                Achievements
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex-1 py-4 px-6 font-semibold transition ${
                  activeTab === "settings"
                    ? "border-b-4 border-primary text-primary"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                Settings
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-primary to-mint rounded-xl p-4 text-white">
                      <div className="text-3xl font-bold mb-1">
                        {stats.currentStreak}
                      </div>
                      <div className="text-sm opacity-90">Day Streak 🔥</div>
                    </div>
                    <div className="bg-gradient-to-br from-secondary to-blue-400 rounded-xl p-4 text-white">
                      <div className="text-3xl font-bold mb-1">
                        {stats.streakRecord}
                      </div>
                      <div className="text-sm opacity-90">Record Streak</div>
                    </div>
                    <div className="bg-gradient-to-br from-accent to-red-400 rounded-xl p-4 text-white">
                      <div className="text-3xl font-bold mb-1">
                        {stats.totalHabits}
                      </div>
                      <div className="text-sm opacity-90">Active Habits</div>
                    </div>
                    <div className="bg-gradient-to-br from-lavender to-purple-400 rounded-xl p-4 text-white">
                      <div className="text-3xl font-bold mb-1">
                        {stats.completedGoals}
                      </div>
                      <div className="text-sm opacity-90">Goals Achieved</div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h2 className="text-2xl font-bold text-charcoal mb-4">
                      Recent Activity
                    </h2>
                    <div className="space-y-3">
                      {recentActivity.map((activity, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-4 bg-cream rounded-lg hover:shadow-md transition"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                              {activity.date.split(" ")[1]}
                            </div>
                            <div>
                              <p className="font-semibold text-charcoal">
                                {activity.action}
                              </p>
                              <p className="text-sm text-gray-600">
                                {activity.date}
                              </p>
                            </div>
                          </div>
                          <div className="bg-sunrise text-white px-4 py-2 rounded-full font-bold">
                            +{activity.xp} XP
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "achievements" && (
                <div>
                  <h2 className="text-2xl font-bold text-charcoal mb-6">
                    Your Achievements
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {achievements.map((achievement, idx) => (
                      <div
                        key={idx}
                        className={`p-6 rounded-xl border-2 transition ${
                          achievement.unlocked
                            ? "bg-gradient-to-br from-primary to-mint border-primary shadow-lg"
                            : "bg-gray-100 border-gray-300 opacity-60"
                        }`}
                      >
                        <div className="text-5xl mb-3 text-center">
                          {achievement.icon}
                        </div>
                        <h3 className="font-bold text-lg text-center mb-1">
                          {achievement.name}
                        </h3>
                        <p className="text-sm text-center text-gray-600">
                          {achievement.desc}
                        </p>
                        {achievement.unlocked && (
                          <div className="mt-3 text-center">
                            <Award className="inline text-sunrise" size={20} />
                            <span className="ml-2 text-sm font-semibold text-sunrise">
                              Unlocked!
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-charcoal mb-6">
                      Account Settings
                    </h2>

                    {/* Profile Settings */}
                    <div className="bg-cream rounded-xl p-6 mb-6">
                      <h3 className="font-bold text-lg mb-4">
                        Profile Information
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                name: e.target.value,
                              })
                            }
                            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                email: e.target.value,
                              })
                            }
                            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Timezone
                          </label>
                          <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none">
                            <option>{profileData.timezone}</option>
                            <option>GMT+0 (London)</option>
                            <option>GMT-5 (New York)</option>
                            <option>GMT+1 (Paris)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Notification Settings */}
                    <div className="bg-cream rounded-xl p-6 mb-6">
                      <h3 className="font-bold text-lg mb-4">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-gray-700">
                            Email notifications
                          </span>
                          <input
                            type="checkbox"
                            checked={profileData.notifications.email}
                            className="w-5 h-5"
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-gray-700">
                            Push notifications
                          </span>
                          <input
                            type="checkbox"
                            checked={profileData.notifications.push}
                            className="w-5 h-5"
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-gray-700">
                            Weekly summary email
                          </span>
                          <input
                            type="checkbox"
                            checked={profileData.notifications.weekly}
                            className="w-5 h-5"
                          />
                        </label>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition">
                        Save Changes
                      </button>
                      <button className="bg-gray-200 text-charcoal py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center gap-2">
                        <LogOut size={20} />
                        Log Out
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
