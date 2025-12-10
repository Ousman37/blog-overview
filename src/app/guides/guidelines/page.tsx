// src/app/guides/guidelines/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const guidelineCategories = [
  {
    category: "Code Quality",
    items: [
      {
        title: "JavaScript/TypeScript Standards",
        description: "Best practices for writing clean, maintainable JavaScript and TypeScript code",
        icon: "📝",
        rules: 15,
        lastUpdated: "2024-03-01"
      },
      {
        title: "CSS & Styling Guidelines",
        description: "Consistent styling approaches and CSS architecture patterns",
        icon: "🎨",
        rules: 12,
        lastUpdated: "2024-02-15"
      },
      {
        title: "Naming Conventions",
        description: "Consistent naming for variables, functions, files, and components",
        icon: "🏷️",
        rules: 8,
        lastUpdated: "2024-03-10"
      }
    ]
  },
  {
    category: "Architecture",
    items: [
      {
        title: "Component Design Principles",
        description: "Guidelines for creating reusable and maintainable components",
        icon: "🧩",
        rules: 10,
        lastUpdated: "2024-02-28"
      },
      {
        title: "API Design Standards",
        description: "RESTful API design patterns and best practices",
        icon: "🔌",
        rules: 14,
        lastUpdated: "2024-03-05"
      },
      {
        title: "State Management",
        description: "Patterns for managing application state effectively",
        icon: "📊",
        rules: 9,
        lastUpdated: "2024-02-20"
      }
    ]
  },
  {
    category: "Development Process",
    items: [
      {
        title: "Git Workflow",
        description: "Branching strategies, commit conventions, and PR guidelines",
        icon: "📚",
        rules: 11,
        lastUpdated: "2024-03-12"
      },
      {
        title: "Code Review Checklist",
        description: "Comprehensive checklist for thorough code reviews",
        icon: "✅",
        rules: 18,
        lastUpdated: "2024-02-25"
      },
      {
        title: "Testing Standards",
        description: "Unit, integration, and E2E testing best practices",
        icon: "🧪",
        rules: 13,
        lastUpdated: "2024-03-08"
      }
    ]
  }
];

const quickChecks = [
  "✅ Code follows consistent formatting",
  "✅ Meaningful variable and function names",
  "✅ Proper error handling implemented",
  "✅ Tests cover critical functionality",
  "✅ Documentation updated for changes",
  "✅ Performance considerations addressed",
  "✅ Accessibility requirements met",
  "✅ Security best practices followed"
];

const popularGuidelines = [
  {
    name: "Google TypeScript Style",
    language: "TypeScript",
    stars: "4.8k",
    link: "https://google.github.io/styleguide/tsguide.html"
  },
  {
    name: "Airbnb JavaScript",
    language: "JavaScript",
    stars: "128k",
    link: "https://github.com/airbnb/javascript"
  },
  {
    name: "CSS Guidelines",
    language: "CSS",
    stars: "8.2k",
    link: "https://cssguidelin.es/"
  },
  {
    name: "Conventional Commits",
    language: "Git",
    stars: "26k",
    link: "https://www.conventionalcommits.org/"
  }
];

export default function GuidelinesPage() {
  const [activeCategory, setActiveCategory] = useState("Code Quality");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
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
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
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
          <div className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 px-3 py-1 text-sm font-medium mb-6">
            Development Standards
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Development{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Guidelines & Best Practices
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive guidelines for writing clean, maintainable, and scalable code across your projects.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {guidelineCategories.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                activeCategory === category.category
                  ? "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              <span className="text-lg mr-2">
                {category.category === "Code Quality" && "📝"}
                {category.category === "Architecture" && "🏗️"}
                {category.category === "Development Process" && "🔄"}
              </span>
              {category.category}
            </button>
          ))}
        </div>

        {/* Guidelines Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {guidelineCategories
            .find(cat => cat.category === activeCategory)
            ?.items.map((guideline, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <span className="text-2xl mr-3">{guideline.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {guideline.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      {guideline.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{guideline.rules} guidelines</span>
                      <span>Updated {new Date(guideline.lastUpdated).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <Link
                  href={`/guides/guidelines/${guideline.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="w-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-800/30 transition-colors inline-block text-center"
                >
                  View Guidelines
                </Link>
              </div>
            ))}
        </div>

        {/* Quick Checklist Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">✅</span>
            Code Review Checklist
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {quickChecks.map((check, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200/70 dark:border-gray-600"
              >
                <span className="text-green-500 mr-3">✓</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{check}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Guidelines Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">⭐</span>
            Popular Style Guides
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {popularGuidelines.map((guide, index) => (
              <a
                key={index}
                href={guide.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {guide.name}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                  <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded text-xs">
                    {guide.language}
                  </span>
                  <span className="flex items-center">
                    ⭐ {guide.stars}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Guidelines Adoption */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Implement Guidelines in Your Team</h2>
            <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
              Follow our step-by-step guide to successfully adopt and enforce coding standards in your organization.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { step: "1. Assessment", desc: "Evaluate current codebase and identify gaps" },
                { step: "2. Customization", desc: "Tailor guidelines to your team's needs" },
                { step: "3. Implementation", desc: "Integrate with tools and processes" }
              ].map((stage, index) => (
                <div key={index} className="bg-indigo-500/20 rounded-lg p-4 text-center">
                  <div className="text-sm font-medium mb-1">{stage.step}</div>
                  <div className="text-xs opacity-90">{stage.desc}</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Get Implementation Guide
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Tooling Integration */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">⚙️</span>
              Tooling & Automation
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Tools to automate guideline enforcement and code quality checks.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📋 ESLint Configuration
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🎨 Prettier Setup
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🔍 Code Review Tools
              </button>
            </div>
          </div>

          {/* Team Training */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">👥</span>
              Team Adoption
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Resources for training your team and ensuring guideline adoption.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🎓 Training Materials
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                📊 Adoption Metrics
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🔄 Feedback Process
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Stay Updated with Best Practices
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to receive updates on new guidelines, tooling recommendations, and industry best practices.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors"
          >
            Subscribe for Guidelines Updates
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