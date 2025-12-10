// src/app/guides/training/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const trainingResources = [
  {
    category: "Technical Skills",
    items: [
      {
        title: "Full-Stack Development",
        description: "Comprehensive guide to becoming a full-stack developer",
        duration: "6-12 months",
        level: "Beginner to Advanced",
        icon: "🌐",
        progress: 75
      },
      {
        title: "Cloud Certification",
        description: "Prepare for AWS, Azure, or Google Cloud certifications",
        duration: "2-4 months",
        level: "Intermediate",
        icon: "☁️",
        progress: 60
      },
      {
        title: "Data Science Fundamentals",
        description: "Learn data analysis, visualization, and machine learning basics",
        duration: "3-6 months",
        level: "Beginner",
        icon: "📊",
        progress: 45
      }
    ]
  },
  {
    category: "Soft Skills",
    items: [
      {
        title: "Technical Communication",
        description: "Master the art of explaining complex technical concepts",
        duration: "4-8 weeks",
        level: "All Levels",
        icon: "💬",
        progress: 85
      },
      {
        title: "Leadership Development",
        description: "Build leadership skills for tech management roles",
        duration: "2-3 months",
        level: "Intermediate",
        icon: "👨‍💼",
        progress: 70
      },
      {
        title: "Agile Methodology",
        description: "Learn Scrum, Kanban, and other agile frameworks",
        duration: "4-6 weeks",
        level: "Beginner",
        icon: "🔄",
        progress: 90
      }
    ]
  },
  {
    category: "Specialized Training",
    items: [
      {
        title: "DevOps Practices",
        description: "CI/CD, containerization, and infrastructure as code",
        duration: "3-5 months",
        level: "Intermediate",
        icon: "⚙️",
        progress: 55
      },
      {
        title: "UX/UI Design for Developers",
        description: "Learn design principles and user-centered development",
        duration: "2-4 months",
        level: "Beginner",
        icon: "🎨",
        progress: 40
      },
      {
        title: "Cybersecurity Fundamentals",
        description: "Essential security practices for developers",
        duration: "1-2 months",
        level: "All Levels",
        icon: "🔒",
        progress: 65
      }
    ]
  }
];

const trainingTips = [
  "Set aside dedicated time each week for skill development",
  "Work on real projects to apply what you learn",
  "Join study groups or find an accountability partner",
  "Take notes and create your own documentation",
  "Practice consistently rather than in large, infrequent chunks",
  "Seek feedback from experienced professionals"
];

const learningPlatforms = [
  {
    name: "Interactive Coding",
    platforms: ["FreeCodeCamp", "Codecademy", "Exercism"],
    bestFor: "Hands-on practice"
  },
  {
    name: "Video Courses",
    platforms: ["Udemy", "Coursera", "Pluralsight"],
    bestFor: "Structured learning"
  },
  {
    name: "Documentation",
    platforms: ["MDN Web Docs", "Official Docs", "Stack Overflow"],
    bestFor: "Reference & troubleshooting"
  },
  {
    name: "Community Learning",
    platforms: ["Discord Communities", "Meetups", "Open Source"],
    bestFor: "Collaboration & networking"
  }
];

export default function TrainingPage() {
  const [activeCategory, setActiveCategory] = useState("Technical Skills");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Clean up Heurio extension elements
    const cleanupExtension = () => {
      // Remove Heurio extension elements if they exist
      const heurioElements = document.querySelectorAll('[id*="heurio"], [class*="heurio"]');
      heurioElements.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
      
      // Also check for any hidden divs that might be from extensions
      const hiddenDivs = document.querySelectorAll('div[hidden]');
      hiddenDivs.forEach(div => {
        if (div.id.includes('heurio') || div.className.includes('heurio')) {
          if (div.parentNode) {
            div.parentNode.removeChild(div);
          }
        }
      });
    };

    // Run cleanup after a short delay to ensure DOM is ready
    const timer = setTimeout(cleanupExtension, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Don't render anything until client-side to avoid hydration mismatch
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Add a script to handle extension interference */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Clean up Heurio extension elements
            (function() {
              function cleanupHeurio() {
                const elements = document.querySelectorAll('[id*="heurio"], [class*="heurio"]');
                elements.forEach(el => {
                  if (el.parentNode) {
                    el.parentNode.removeChild(el);
                  }
                });
                
                // Remove any hidden divs that might be from extensions
                const hiddenDivs = document.querySelectorAll('div[hidden]');
                hiddenDivs.forEach(div => {
                  if (div.id && div.id.includes('heurio') || 
                      div.className && div.className.includes('heurio')) {
                    if (div.parentNode) {
                      div.parentNode.removeChild(div);
                    }
                  }
                });
              }
              
              // Run cleanup when DOM is ready
              if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', cleanupHeurio);
              } else {
                cleanupHeurio();
              }
              
              // Also run cleanup after a short delay to catch any late injections
              setTimeout(cleanupHeurio, 1000);
            })();
          `,
        }}
      />
      
      {/* Navigation */}
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/guides"
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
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
          <div className="inline-flex items-center rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 px-3 py-1 text-sm font-medium mb-6">
            Professional Development
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Tech Training &{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Skill Development
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive training resources to level up your technical and professional skills.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {trainingResources.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                activeCategory === category.category
                  ? "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              <span className="text-lg mr-2">
                {category.category === "Technical Skills" && "💻"}
                {category.category === "Soft Skills" && "🌟"}
                {category.category === "Specialized Training" && "🎯"}
              </span>
              {category.category}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {trainingResources
            .find(cat => cat.category === activeCategory)
            ?.items.map((resource, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <span className="text-2xl mr-3">{resource.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {resource.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                      <span>{resource.duration}</span>
                      <span>•</span>
                      <span className="capitalize">{resource.level}</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${resource.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Progress</span>
                      <span>{resource.progress}%</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-800/30 transition-colors">
                  Continue Training
                </button>
              </div>
            ))}
        </div>

        {/* Learning Platforms Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">🏫</span>
            Learning Platforms
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPlatforms.map((platform, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600 text-center"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {platform.name}
                </h3>
                <div className="space-y-1 mb-4">
                  {platform.platforms.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="text-sm text-gray-600 dark:text-gray-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                  {platform.bestFor}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">💡</span>
            Effective Learning Strategies
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {trainingTips.map((tip, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200/70 dark:border-gray-600"
              >
                <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Training Plan */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">90-Day Skill Mastery Plan</h2>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Join our structured learning program to master new skills in just 90 days.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { phase: "Foundation", weeks: "Weeks 1-4", focus: "Basics & Fundamentals" },
                { phase: "Building", weeks: "Weeks 5-8", focus: "Projects & Practice" },
                { phase: "Mastery", weeks: "Weeks 9-12", focus: "Advanced Concepts" }
              ].map((stage, index) => (
                <div key={index} className="bg-purple-500/20 rounded-lg p-4 text-center">
                  <div className="text-sm font-medium mb-1">{stage.phase}</div>
                  <div className="text-xs opacity-80 mb-2">{stage.weeks}</div>
                  <div className="text-xs opacity-90">{stage.focus}</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Start Learning Plan
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Certification Guide */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">🏆</span>
              Certification Prep
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Resources for popular tech certifications and exams.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📝 AWS Certification Guide
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🐍 Python Certification
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                ⚛️ React Certification
              </button>
            </div>
          </div>

          {/* Community Learning */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">👥</span>
              Learning Community
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect with other learners and experts for collaborative growth.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💬 Study Groups
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🎯 Mentorship Program
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📚 Resource Sharing
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Get Training Updates
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to receive new course recommendations, learning strategies, and training opportunities.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            Subscribe for Training Tips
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