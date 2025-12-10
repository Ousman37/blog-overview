// src/app/guides/open-source/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const openSourceResources = [
  {
    category: "Getting Started",
    items: [
      {
        title: "First Contribution Guide",
        description: "Step-by-step guide to making your first open source contribution",
        icon: "🚀",
        difficulty: "Beginner",
        time: "1-2 hours",
        steps: 5
      },
      {
        title: "Finding Projects",
        description: "How to discover projects that welcome new contributors",
        icon: "🔍",
        difficulty: "Beginner",
        time: "30 min",
        steps: 3
      },
      {
        title: "Setting Up Environment",
        description: "Local development setup for open source contributions",
        icon: "💻",
        difficulty: "Beginner",
        time: "1 hour",
        steps: 4
      }
    ]
  },
  {
    category: "Advanced Contributions",
    items: [
      {
        title: "Bug Fixing",
        description: "How to identify, reproduce, and fix bugs in open source projects",
        icon: "🐛",
        difficulty: "Intermediate",
        time: "2-4 hours",
        steps: 6
      },
      {
        title: "Feature Development",
        description: "Process for proposing and implementing new features",
        icon: "✨",
        difficulty: "Intermediate",
        time: "4-8 hours",
        steps: 7
      },
      {
        title: "Documentation",
        description: "Writing effective documentation and improving existing docs",
        icon: "📚",
        difficulty: "Beginner",
        time: "1-3 hours",
        steps: 4
      }
    ]
  },
  {
    category: "Maintenance",
    items: [
      {
        title: "Project Maintenance",
        description: "Managing issues, pull requests, and community interactions",
        icon: "🛠️",
        difficulty: "Advanced",
        time: "Ongoing",
        steps: 8
      },
      {
        title: "Community Building",
        description: "Growing and nurturing an open source community",
        icon: "👥",
        difficulty: "Advanced",
        time: "Ongoing",
        steps: 6
      },
      {
        title: "Sustainability",
        description: "Funding and maintaining long-term project health",
        icon: "🌱",
        difficulty: "Advanced",
        time: "Ongoing",
        steps: 5
      }
    ]
  }
];

const popularProjects = [
  {
    name: "React",
    language: "JavaScript",
    stars: "206k",
    goodFirstIssues: "12",
    link: "https://github.com/facebook/react"
  },
  {
    name: "VS Code",
    language: "TypeScript",
    stars: "147k",
    goodFirstIssues: "8",
    link: "https://github.com/microsoft/vscode"
  },
  {
    name: "TensorFlow",
    language: "Python",
    stars: "175k",
    goodFirstIssues: "15",
    link: "https://github.com/tensorflow/tensorflow"
  },
  {
    name: "Kubernetes",
    language: "Go",
    stars: "98k",
    goodFirstIssues: "6",
    link: "https://github.com/kubernetes/kubernetes"
  }
];

const contributionTips = [
  "Read the project's CONTRIBUTING.md file carefully",
  "Start with 'good first issue' labeled tickets",
  "Communicate with maintainers before starting work",
  "Write clear commit messages and pull request descriptions",
  "Be patient and respectful in all interactions",
  "Test your changes thoroughly before submitting",
  "Follow the project's coding style and conventions",
  "Be open to feedback and willing to iterate"
];

export default function OpenSourcePage() {
  const [activeCategory, setActiveCategory] = useState("Getting Started");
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
        if (div.id && div.id.includes('heurio') || 
            div.className && div.className.includes('heurio')) {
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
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
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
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
          <div className="inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 px-3 py-1 text-sm font-medium mb-6">
            Community Development
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Open Source{" "}
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Contribution Guide
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Learn how to contribute to open source projects, from your first pull request to maintaining your own projects.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {openSourceResources.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`flex items-center px-6 py-3 rounded-xl border transition-all ${
                activeCategory === category.category
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              <span className="text-lg mr-2">
                {category.category === "Getting Started" && "🚀"}
                {category.category === "Advanced Contributions" && "💪"}
                {category.category === "Maintenance" && "🛠️"}
              </span>
              {category.category}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {openSourceResources
            .find(cat => cat.category === activeCategory)
            ?.items.map((resource, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <span className="text-2xl mr-3">{resource.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {resource.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                      <span className="capitalize">{resource.difficulty}</span>
                      <span>{resource.time}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(resource.steps / 8) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {resource.steps} steps
                    </div>
                  </div>
                </div>
                <button className="w-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-100 dark:hover:bg-green-800/30 transition-colors">
                  Start Learning
                </button>
              </div>
            ))}
        </div>

        {/* Popular Projects Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">⭐</span>
            Popular Projects for Contributors
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {popularProjects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {project.name}
                </h3>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mb-3">
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded text-xs">
                    {project.language}
                  </span>
                  <span className="flex items-center">
                    ⭐ {project.stars}
                  </span>
                </div>
                <div className="text-xs text-green-600 dark:text-green-400">
                  {project.goodFirstIssues} good first issues available
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Contribution Tips */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="text-2xl mr-3">💡</span>
            Essential Contribution Tips
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {contributionTips.map((tip, index) => (
              <div
                key={index}
                className="flex items-start bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200/70 dark:border-gray-600"
              >
                <span className="text-green-500 mr-3 mt-0.5">✓</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution Journey */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Open Source Journey</h2>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Follow this path to go from first-time contributor to experienced maintainer.
            </p>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              {[
                { stage: "First PR", time: "1-2 weeks", goal: "Make first contribution" },
                { stage: "Regular Contributor", time: "1-3 months", goal: "5+ contributions" },
                { stage: "Core Contributor", time: "3-6 months", goal: "Review PRs, triage issues" },
                { stage: "Maintainer", time: "6-12+ months", goal: "Project ownership" }
              ].map((stage, index) => (
                <div key={index} className="bg-green-500/20 rounded-lg p-4 text-center">
                  <div className="text-sm font-medium mb-1">{stage.stage}</div>
                  <div className="text-xs opacity-80 mb-2">{stage.time}</div>
                  <div className="text-xs opacity-90">{stage.goal}</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Start Your Journey
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Tools & Platforms */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">⚙️</span>
              Essential Tools
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Tools and platforms that make open source contribution easier.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🐙 GitHub & Git
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🐛 Issue Trackers
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💬 Communication Tools
              </button>
            </div>
          </div>

          {/* Community Resources */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="text-xl mr-3">👥</span>
              Community & Support
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect with other contributors and get support.
            </p>
            <div className="space-y-2">
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                💬 Contributor Communities
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🎓 Mentorship Programs
              </button>
              <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                🏆 Recognition Programs
              </button>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Stay Updated with Open Source
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Get notified about new projects, contribution opportunities, and open source best practices.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-colors"
          >
            Subscribe for Open Source Updates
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