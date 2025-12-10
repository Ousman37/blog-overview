// src/app/get-started/page.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function GetStartedPage() {
  const [activeTab, setActiveTab] = useState("designers");

  const userTypes = [
    { id: "designers", label: "Designers", icon: "🎨" },
    { id: "developers", label: "Developers", icon: "💻" },
    { id: "product", label: "Product Managers", icon: "📊" },
  ];

  const resources = {
    designers: [
      {
        title: "Design Systems Guide",
        description: "Learn how to build scalable design systems from scratch",
        link: "/guides/design-systems",
        icon: "🎨"
      },
      {
        title: "Figma Components",
        description: "Ready-to-use Figma components and templates",
        link: "/resources/figma",
        icon: "📐"
      },
      {
        title: "UX Research Toolkit",
        description: "Templates and frameworks for user research",
        link: "/resources/ux-research",
        icon: "🔍"
      }
    ],
    developers: [
      {
        title: "Component Library",
        description: "Production-ready React components with Tailwind CSS",
        link: "/resources/components",
        icon: "⚛️"
      },
      {
        title: "API Integration Guide",
        description: "Best practices for API integration and state management",
        link: "/guides/api-integration",
        icon: "🔌"
      },
      {
        title: "Performance Optimization",
        description: "Techniques for optimizing web application performance",
        link: "/guides/performance",
        icon: "⚡"
      }
    ],
    product: [
      {
        title: "Product Strategy Templates",
        description: "Frameworks for product planning and roadmapping",
        link: "/resources/strategy",
        icon: "🗺️"
      },
      {
        title: "User Story Mapping",
        description: "Guide to effective user story creation and prioritization",
        link: "/guides/user-stories",
        icon: "📋"
      },
      {
        title: "Metrics Dashboard",
        description: "Templates for tracking product metrics and KPIs",
        link: "/resources/metrics",
        icon: "📈"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Navigation */}
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/"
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
              d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to Home
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 text-sm font-medium mb-6">
          Welcome to Blog Overview
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
          Get Started with{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Design & Tech Resources
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
          Everything you need to kickstart your journey in design, development, and product management.
        </p>
      </section>

      {/* User Type Selection */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            I'm a...
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {userTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                  activeTab === type.id
                    ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
                    : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                }`}
              >
                <span className="text-lg mr-2">{type.icon}</span>
                {type.label}
              </button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {resources[activeTab as keyof typeof resources].map((resource, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <span className="text-2xl mr-3">{resource.icon}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {resource.description}
                    </p>
                  </div>
                </div>
                <Link
                  href={resource.link}
                  className="inline-flex items-center text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 text-sm font-medium"
                >
                  Explore resource
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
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
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Newsletter Signup */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
            <p className="text-emerald-100 mb-4">
              Get the latest design systems, development tips, and product insights delivered to your inbox.
            </p>
            <Link
              href="/subscribe"
              className="inline-flex items-center bg-white text-emerald-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Subscribe to Newsletter
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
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

          {/* Community */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Join the Community</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect with other designers, developers, and product managers to share knowledge and collaborate.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💬 Discord Community
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🐦 Twitter Updates
              </button>
            </div>
          </div>
        </div>

        {/* Quick Start Guide */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Quick Start Guide</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Explore Resources",
                description: "Browse our curated collection of design systems, code components, and product templates."
              },
              {
                step: "2",
                title: "Join Newsletter",
                description: "Subscribe to get weekly updates and exclusive content straight to your inbox."
              },
              {
                step: "3",
                title: "Start Building",
                description: "Apply what you've learned to your projects and join our community for support."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}