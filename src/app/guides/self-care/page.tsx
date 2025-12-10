// src/app/guides/self-care/page.tsx
// src/app/guides/self-care/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const selfCareResources = [
  {
    category: "Mental Health",
    items: [
      {
        title: "Mindfulness Meditation Guide",
        description: "Learn basic mindfulness techniques to reduce stress and improve focus",
        duration: "10 min daily",
        level: "Beginner",
        icon: "🧠"
      },
      {
        title: "Digital Detox Challenge",
        description: "7-day plan to reduce screen time and digital overload",
        duration: "7 days",
        level: "Intermediate",
        icon: "📵"
      },
      {
        title: "Anxiety Management Techniques",
        description: "Practical strategies for managing anxiety in high-pressure environments",
        duration: "15 min",
        level: "Beginner",
        icon: "🌊"
      }
    ]
  },
  {
    category: "Physical Wellness",
    items: [
      {
        title: "Desk Yoga Routine",
        description: "Simple yoga stretches you can do at your desk to relieve tension",
        duration: "5 min",
        level: "Beginner",
        icon: "🧘"
      },
      {
        title: "Ergonomic Workspace Setup",
        description: "Guide to creating a comfortable and healthy workspace",
        duration: "30 min setup",
        level: "Intermediate",
        icon: "💺"
      },
      {
        title: "Eye Strain Prevention",
        description: "Exercises and habits to prevent digital eye strain",
        duration: "2 min hourly",
        level: "Beginner",
        icon: "👀"
      }
    ]
  },
  {
    category: "Work-Life Balance",
    items: [
      {
        title: "Time Blocking Method",
        description: "Learn how to structure your day for better productivity and balance",
        duration: "Ongoing",
        level: "Intermediate",
        icon: "⏰"
      },
      {
        title: "Setting Healthy Boundaries",
        description: "How to set and maintain professional and personal boundaries",
        duration: "Ongoing",
        level: "Advanced",
        icon: "🚧"
      },
      {
        title: "Burnout Prevention Guide",
        description: "Recognize early signs of burnout and prevent it",
        duration: "Ongoing",
        level: "Intermediate",
        icon: "🔥"
      }
    ]
  }
];

const quickTips = [
  "Take a 5-minute break every hour to stretch and walk around",
  "Practice the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds",
  "Set clear work hours and stick to them",
  "Keep water at your desk and stay hydrated throughout the day",
  "Use pomodoro technique: 25min work, 5min break",
  "Practice deep breathing exercises when feeling stressed"
];

export default function SelfCarePage() {
  const [activeCategory, setActiveCategory] = useState("Mental Health");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Clean up any extension interference after mount
    const cleanupExtension = () => {
      // Remove Heurio extension elements if they exist
      const heurioElements = document.querySelectorAll('#heurio-app, .heurio-app, .heurio-overlay');
      heurioElements.forEach(el => el.remove());
    };

    cleanupExtension();
  }, []);

  // Don't render anything until client-side to avoid hydration mismatch
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Navigation */}
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/guides"
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to Guides
        </Link>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-200 px-3 py-1 text-sm font-medium mb-6">
            Wellness Guide
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Self-Care for{" "}
            <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Tech Professionals
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Practical strategies and resources to maintain mental and physical well-being in the fast-paced tech industry.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {selfCareResources.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                activeCategory === category.category
                  ? "bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800 text-pink-700 dark:text-pink-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              <span className="text-lg mr-2">
                {category.category === "Mental Health" && "🧠"}
                {category.category === "Physical Wellness" && "💪"}
                {category.category === "Work-Life Balance" && "⚖️"}
              </span>
              {category.category}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {selfCareResources
            .find(cat => cat.category === activeCategory)
            ?.items.map((resource, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <span className="text-2xl mr-3">{resource.icon}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {resource.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>{resource.duration}</span>
                      <span>•</span>
                      <span className="capitalize">{resource.level}</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-100 dark:hover:bg-pink-800/30 transition-colors">
                  Start Guide
                </button>
              </div>
            ))}
        </div>

        {/* Quick Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">💡</span>
            Quick Self-Care Tips
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickTips.map((tip, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200/70 dark:border-gray-600"
              >
                <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Wellness Challenge */}
        <div className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">7-Day Wellness Challenge</h2>
            <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
              Join our free 7-day challenge to build sustainable self-care habits tailored for tech professionals.
            </p>
            <div className="grid md:grid-cols-7 gap-2 mb-6">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                <div key={day} className="bg-pink-500/20 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium">Day {day}</div>
                  <div className="text-xs opacity-80">Challenge</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-pink-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Join Challenge
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Community Support */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">🤝</span>
              Community Support
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect with others who understand the unique challenges of working in tech.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💬 Mental Health Support Group
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🧘 Wellness Workshops
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📚 Resource Library
              </button>
            </div>
          </div>

          {/* Professional Help */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">👩‍💼</span>
              Professional Resources
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              When self-care isn&apos;t enough, here are professional resources that can help.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📞 Crisis Hotlines
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🏥 Therapist Directory
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💼 Employee Assistance Programs
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Get Weekly Wellness Tips
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to receive practical self-care strategies and mental health resources tailored for tech professionals.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-pink-600 to-rose-600 text-white px-6 py-3 rounded-lg font-medium hover:from-pink-700 hover:to-rose-700 transition-colors"
          >
            Subscribe for Wellness Tips
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}