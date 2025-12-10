// src/app/guides/career/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const careerResources = [
  {
    category: "Career Development",
    items: [
      {
        title: "Tech Career Roadmap",
        description: "Step-by-step guide to advancing your career in technology",
        duration: "30 min read",
        level: "All Levels",
        icon: "🗺️"
      },
      {
        title: "Skill Development Plan",
        description: "Create a personalized plan to acquire in-demand tech skills",
        duration: "20 min",
        level: "Beginner",
        icon: "📚"
      },
      {
        title: "Mentorship Guide",
        description: "How to find and work with mentors in the tech industry",
        duration: "15 min",
        level: "All Levels",
        icon: "👥"
      }
    ]
  },
  {
    category: "Job Search",
    items: [
      {
        title: "Tech Resume Mastery",
        description: "Create a resume that stands out in the tech industry",
        duration: "25 min",
        level: "All Levels",
        icon: "📄"
      },
      {
        title: "Portfolio Building",
        description: "Build an impressive portfolio that showcases your skills",
        duration: "45 min",
        level: "Intermediate",
        icon: "💼"
      },
      {
        title: "Networking Strategy",
        description: "Effective networking techniques for tech professionals",
        duration: "20 min",
        level: "All Levels",
        icon: "🌐"
      }
    ]
  },
  {
    category: "Interview Preparation",
    items: [
      {
        title: "Technical Interview Guide",
        description: "Comprehensive preparation for technical interviews",
        duration: "40 min",
        level: "All Levels",
        icon: "💻"
      },
      {
        title: "Behavioral Questions",
        description: "Master the art of answering behavioral interview questions",
        duration: "20 min",
        level: "All Levels",
        icon: "🗣️"
      },
      {
        title: "Salary Negotiation",
        description: "Strategies for negotiating your tech job offer",
        duration: "25 min",
        level: "Intermediate",
        icon: "💰"
      }
    ]
  }
];

const careerTips = [
  "Contribute to open source projects to build your portfolio",
  "Attend tech meetups and conferences for networking",
  "Create a personal website to showcase your work",
  "Practice coding problems regularly on platforms like LeetCode",
  "Follow industry leaders and companies on social media",
  "Set up informational interviews to learn about different roles"
];

const careerPaths = [
  {
    title: "Frontend Development",
    skills: ["HTML/CSS", "JavaScript", "React", "TypeScript"],
    demand: "High",
    salary: "$85k-$150k"
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Python", "Java", "Databases"],
    demand: "High",
    salary: "$90k-$160k"
  },
  {
    title: "DevOps Engineering",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    demand: "Very High",
    salary: "$100k-$180k"
  },
  {
    title: "Data Science",
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    demand: "High",
    salary: "$95k-$170k"
  }
];

export default function CareerPage() {
  const [activeCategory, setActiveCategory] = useState("Career Development");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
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
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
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
          <div className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 text-sm font-medium mb-6">
            Career Development
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Tech Career{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Growth Guide
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Resources and strategies to advance your career in the technology industry.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {careerResources.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                activeCategory === category.category
                  ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              <span className="text-lg mr-2">
                {category.category === "Career Development" && "🚀"}
                {category.category === "Job Search" && "🔍"}
                {category.category === "Interview Preparation" && "💼"}
              </span>
              {category.category}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {careerResources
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
                <button className="w-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-colors">
                  Access Guide
                </button>
              </div>
            ))}
        </div>

        {/* Career Paths Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">🎯</span>
            Popular Tech Career Paths
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {careerPaths.map((path, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {path.title}
                </h3>
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Key Skills:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {path.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/30 px-2.5 py-1 text-xs text-blue-700 dark:text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Demand: </span>
                    <span className={`text-sm font-medium ${
                      path.demand === "Very High" ? "text-green-600 dark:text-green-400" : "text-blue-600 dark:text-blue-400"
                    }`}>
                      {path.demand}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Salary: </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {path.salary}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">💡</span>
            Career Growth Tips
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {careerTips.map((tip, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200/70 dark:border-gray-600"
              >
                <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Career Challenge */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">30-Day Career Boost Challenge</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join our free challenge to build essential career skills and advance your tech career.
            </p>
            <div className="grid grid-cols-5 gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((week) => (
                <div key={week} className="bg-blue-500/20 rounded-lg p-3 text-center">
                  <div className="text-sm font-medium">Week {week}</div>
                  <div className="text-xs opacity-80">5 challenges</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Start Challenge
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Job Search Resources */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">📋</span>
              Job Search Tools
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Essential resources for your tech job search journey.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📄 Resume Templates
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💼 Cover Letter Examples
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🎯 Job Board List
              </button>
            </div>
          </div>

          {/* Learning Resources */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">🎓</span>
              Learning Platforms
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Recommended platforms to upgrade your tech skills.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🆓 Free Coding Courses
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💰 Premium Learning Paths
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🏆 Certification Guides
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Get Career Insights
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to receive job market trends, interview tips, and career advancement strategies.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-colors"
          >
            Subscribe for Career Tips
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