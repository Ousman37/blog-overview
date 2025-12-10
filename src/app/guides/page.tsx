// src/app/guides/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const allGuides = [
  {
    title: "Career Development",
    href: "/guides/career",
    description: "Advance your tech career with proven strategies and resources",
    icon: "🚀",
    category: "Professional Growth",
    difficulty: "All Levels",
    duration: "Ongoing"
  },
  {
    title: "Training & Skills",
    href: "/guides/training",
    description: "Comprehensive training resources for technical and professional skills",
    icon: "🎓",
    category: "Skill Development",
    difficulty: "Beginner to Advanced",
    duration: "1-12 months"
  },
  {
    title: "Guidelines & Standards",
    href: "/guides/guidelines",
    description: "Best practices and coding standards for quality development",
    icon: "📋",
    category: "Quality Assurance",
    difficulty: "All Levels",
    duration: "Ongoing"
  },
  {
    title: "Self-Care & Wellness",
    href: "/guides/self-care",
    description: "Mental health and well-being resources for tech professionals",
    icon: "🧘",
    category: "Wellness",
    difficulty: "All Levels",
    duration: "Ongoing"
  },
  {
    title: "Technology Trends",
    href: "/guides/technology",
    description: "Stay updated with the latest technology trends and innovations",
    icon: "💻",
    category: "Industry Insights",
    difficulty: "All Levels",
    duration: "Ongoing"
  },
  {
    title: "Open Source",
    href: "/guides/open-source",
    description: "Guide to contributing to and maintaining open source projects",
    icon: "📦",
    category: "Community",
    difficulty: "Intermediate",
    duration: "2-6 months"
  }
];

const guideCategories = [
  "All Guides",
  "Professional Growth",
  "Skill Development",
  "Quality Assurance",
  "Wellness",
  "Industry Insights",
  "Community"
];

export default function GuidesPage() {
  const [activeCategory, setActiveCategory] = useState("All Guides");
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  const filteredGuides = activeCategory === "All Guides" 
    ? allGuides 
    : allGuides.filter(guide => guide.category === activeCategory);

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
          href="/"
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
          Back to Home
        </Link>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 text-sm font-medium mb-6">
            Learning Resources
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Guides & Resources
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our curated collection of guides to advance your skills, career, and well-being in the tech industry.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {guideCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full border transition-all ${
                activeCategory === category
                  ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300"
                  : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredGuides.map((guide, index) => (
            <Link
              key={index}
              href={guide.href}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200/70 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="text-center mb-4">
                <span className="text-4xl">{guide.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {guide.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 text-center">
                {guide.description}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {guide.category}
                </span>
                <span>{guide.duration}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>Difficulty: {guide.difficulty}</span>
                <span className="flex items-center text-blue-600 dark:text-blue-400">
                  Explore <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: "50+", label: "Comprehensive Guides" },
              { number: "1000+", label: "Active Learners" },
              { number: "95%", label: "Satisfaction Rate" },
              { number: "24/7", label: "Updated Resources" }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Path */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white mb-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Structured Learning Path</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Follow our recommended learning journey to maximize your growth and career advancement.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {[
                {
                  phase: "Foundation",
                  guides: ["Training & Skills", "Guidelines & Standards"],
                  duration: "1-3 months"
                },
                {
                  phase: "Specialization",
                  guides: ["Career Development", "Technology Trends"],
                  duration: "3-6 months"
                },
                {
                  phase: "Mastery",
                  guides: ["Open Source", "Leadership"],
                  duration: "6-12+ months"
                }
              ].map((phase, index) => (
                <div key={index} className="bg-blue-500/20 rounded-xl p-6">
                  <div className="text-lg font-semibold mb-2">{phase.phase}</div>
                  <div className="text-sm mb-3">
                    {phase.guides.map((guide, i) => (
                      <div key={i} className="mb-1">• {guide}</div>
                    ))}
                  </div>
                  <div className="text-xs opacity-80">{phase.duration}</div>
                </div>
              ))}
            </div>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Start Your Learning Journey
            </button>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            What Developers Say
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                text: "These guides completely transformed my approach to coding. The guidelines section alone improved my code quality by 200%.",
                author: "Sarah Chen",
                role: "Senior Developer"
              },
              {
                text: "The career development resources helped me negotiate a 30% salary increase and land my dream job at a FAANG company.",
                author: "Marcus Johnson",
                role: "Software Engineer"
              },
              {
                text: "As a team lead, I've made these guides mandatory for my team. The improvement in code quality and team productivity has been phenomenal.",
                author: "Emily Rodriguez",
                role: "Engineering Manager"
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200/70 dark:border-gray-600"
              >
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Never Miss a New Guide
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe to get notified when we publish new guides, update existing resources, and share expert insights.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-colors"
          >
            Subscribe for Updates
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