// src/app/page.tsx
import Link from "next/link";

const topics = ["Design Thinking", "Technology", "Web3", "Programming", "AI"];
const blogTopics = ["Company", "Design", "Technology", "Artificial Intelligence", "Work"];
const guideTopics = ["Guidelines", "Training", "Career", "Self Care"];

const featureCards = [
  {
    badge: "Design",
    date: "Mar 12",
    read: "7 min read",
    title: "Design Systems that Scale with Your Product",
    excerpt: "How to build flexible, accessible components and tokens that keep large teams shipping quickly without chaos.",
    author: "Amina Khalid",
  },
  {
    badge: "AI",
    date: "Mar 8",
    read: "6 min read",
    title: "Practical AI in UX: From Concept to Prototype",
    excerpt: "A hands-on approach to using AI to ideate flows, create microcopy, and validate interaction patterns.",
    author: "Leo Martins",
  },
];

const latestArticles = [
  {
    badge: "Guides",
    date: "Mar 14",
    read: "5 min read",
    title: "Ship Faster with a Lightweight Content Model",
    excerpt: "Define content types and relationships once—so design, dev, and marketing can move in parallel.",
  },
  {
    badge: "Technology",
    date: "Mar 10",
    read: "4 min read",
    title: "Edge Rendering Basics for Modern Web Apps",
    excerpt: "A quick primer on edge functions, caching strategies, and when to keep things server-side.",
  },
  {
    badge: "Work",
    date: "Mar 6",
    read: "5 min read",
    title: "Running Design Critique that Actually Helps",
    excerpt: "Make critique safer, clearer, and faster with roles, prompts, and time-boxed feedback.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 text-sm font-medium mb-4">
              Latest insights from our team
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              Ideas on{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Design, Tech & AI
              </span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Practical guides, systems thinking, and modern web techniques for builders and creatives.
            </p>
          </div>

          <Link
            href="/get-started"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3.5 font-medium hover:from-emerald-700 hover:to-teal-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Get Started
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2 h-5 w-5"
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

        {/* Search */}
        <div className="mt-8 flex items-center gap-3 max-w-2xl">
          <div className="flex-1 relative">
            <label htmlFor="search" className="sr-only">
              Search
            </label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <input
              id="search"
              placeholder="Search articles, topics, and resources…"
              className="w-full rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 pl-10 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
            />
          </div>
          <button
            type="button"
            aria-label="Open filters"
            className="hidden md:inline-flex items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z" />
            </svg>
          </button>
        </div>
      </section>

      {/* Body: main content + RIGHT sidebar */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-8 pb-20">
        {/* Main Content */}
        <div>
          {/* Featured Topics */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Featured Topics
            </h3>
            <Link href="/topics" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
              See all
            </Link>
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            {topics.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer shadow-sm"
              >
                #{t}
              </span>
            ))}
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-b border-gray-200/70 dark:border-gray-700 flex items-center justify-center">
                  <div className="text-emerald-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 opacity-70"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h10M4 18h16" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-2.5 py-1 font-medium">
                      {card.badge}
                    </span>
                    <span>{card.date}</span>
                    <span>•</span>
                    <span>{card.read}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-snug mb-3">
                    {card.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                    {card.excerpt}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex-shrink-0" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">By {card.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Latest Articles */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Latest Articles</h3>
              <Link href="/articles" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
                View all articles
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {latestArticles.map((a) => (
                <article
                  key={a.title}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200/70 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-emerald-500 opacity-70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-2 py-1 font-medium">
                          {a.badge}
                        </span>
                        <span>{a.date}</span>
                        <span>•</span>
                        <span>{a.read}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {a.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">{a.excerpt}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="rounded-2xl overflow-hidden border border-gray-200/70 dark:border-gray-700 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 shadow-sm">
            <div className="grid md:grid-cols-2">
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Join Our Newsletter</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">Get the latest insights delivered to your inbox</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">You can unsubscribe anytime</p>
                <form className="mt-6 flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email…"
                    className="flex-1 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                  />
                  <button
                    className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3.5 font-medium hover:from-emerald-700 hover:to-teal-700 transition-all shadow-md hover:shadow-lg"
                    type="submit"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
              <div className="hidden md:flex bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 items-center justify-center p-8">
                <div className="text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 text-emerald-500 mx-auto opacity-80"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <p className="mt-4 text-gray-700 dark:text-gray-300 font-medium">
                    Stay updated with our latest content
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT Sidebar */}
        <aside className="lg:block">
          <nav className="sticky top-24 space-y-8">
            {/* Trending Topics Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200/70 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                  Trending Topics
                </h3>
                <Link href="/topics" className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline">
                  See all
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <Link
                    key={t}
                    href={`/topics/${t.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex items-center rounded-full bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            </div>

            {/* eBook promo */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-5 text-white">
              <h4 className="font-medium mb-2">New eBook</h4>
              <p className="text-sm text-emerald-100 mb-3">Design Systems Handbook (Free)</p>
              <Link href="/ebook" className="text-sm text-white hover:text-emerald-100 font-medium inline-flex items-center">
                Download now <span className="ml-1">→</span>
              </Link>
            </div>

            {/* Blog Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200/70 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                  Blog Topics
                </h3>
                <Link href="/blog" className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline">
                  See all
                </Link>
              </div>
              <ul className="space-y-3">
                {blogTopics.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/topics/${t.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center py-2 group"
                    >
                      <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 mr-3 group-hover:bg-emerald-500 transition-colors" />
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guides & Tools */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200/70 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                  Guides & Tools
                </h3>
                <Link href="/guides" className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline">
                  See all
                </Link>
              </div>
              <ul className="space-y-3">
                {guideTopics.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/guides/${t.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center py-2 group"
                    >
                      <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 mr-3 group-hover:bg-emerald-500 transition-colors" />
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </aside>
      </section>
    </div>
  );
}



// // src/app/page.tsx
// import Link from "next/link";

// const topics = ["Design Thinking", "Technology", "Web3", "Programming", "AI"];

// // Removed "Crypto"
// const blogTopics = ["Company", "Design", "Technology", "Artificial Intelligence", "Work"];

// // Removed "Mentorship" and "Tutorial"
// const guideTopics = ["Guidelines", "Training", "Career", "Self Care"];

// // Home page feature cards (NOT trading)
// const featureCards = [
//   {
//     badge: "Design",
//     date: "Mar 12",
//     read: "7 min read",
//     title: "Design Systems that Scale with Your Product",
//     excerpt:
//       "How to build flexible, accessible components and tokens that keep large teams shipping quickly without chaos.",
//     author: "Amina Khalid",
//   },
//   {
//     badge: "AI",
//     date: "Mar 8",
//     read: "6 min read",
//     title: "Practical AI in UX: From Concept to Prototype",
//     excerpt:
//       "A hands-on approach to using AI to ideate flows, create microcopy, and validate interaction patterns.",
//     author: "Leo Martins",
//   },
// ];

// // Latest articles (swapped out the investing content)
// const latestArticles = [
//   {
//     badge: "Guides",
//     date: "Mar 14",
//     read: "5 min read",
//     title: "Ship Faster with a Lightweight Content Model",
//     excerpt:
//       "Define content types and relationships once—so design, dev, and marketing can move in parallel.",
//   },
//   {
//     badge: "Technology",
//     date: "Mar 10",
//     read: "4 min read",
//     title: "Edge Rendering Basics for Modern Web Apps",
//     excerpt:
//       "A quick primer on edge functions, caching strategies, and when to keep things server-side.",
//   },
//   {
//     badge: "Work",
//     date: "Mar 6",
//     read: "5 min read",
//     title: "Running Design Critique that Actually Helps",
//     excerpt:
//       "Make critique safer, clearer, and faster with roles, prompts, and time-boxed feedback.",
//   },
// ];

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/30 dark:from-slate-950 dark:to-slate-900">
//       {/* Hero */}
//       <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
//           <div>
//             <div className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 px-3 py-1 text-sm font-medium mb-4">
//               Latest insights from our team
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
//               Ideas on{" "}
//               <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
//                 Design, Tech & AI
//               </span>
//             </h1>
//             <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
//               Practical guides, systems thinking, and modern web techniques for builders and
//               creatives.
//             </p>
//           </div>

//           <Link
//             href="/get-started"
//             className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3.5 font-medium hover:from-indigo-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
//           >
//             Get Started
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="ml-2 h-5 w-5"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </Link>
//         </div>

//         {/* Search (narrower) */}
//         <div className="mt-8 flex items-center gap-3">
//           <div className="w-full md:w-[520px] relative">
//             <label htmlFor="search" className="sr-only">
//               Search
//             </label>
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <svg
//                 className="h-5 w-5 text-slate-400"
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 20 20"
//                 fill="currentColor"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//             </div>
//             <input
//               id="search"
//               placeholder="Search articles, topics, and resources…"
//               className="w-full rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
//             />
//           </div>
//           <button
//   type="button"
//   aria-label="Open filters"
//   className="hidden md:inline-flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
// >
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-5 w-5 text-slate-500"
//     viewBox="0 0 20 20"
//     fill="currentColor"
//     role="img"
//     aria-hidden="true"
//     focusable="false"
//   >
//     <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z" />
//   </svg>
// </button>

//         </div>
//       </section>

//       {/* Body: main content + RIGHT sidebar */}
//       <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-8 pb-16">
//         {/* Main Content */}
//         <div>
//           {/* Featured Topics */}
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
//               Featured Topics
//             </h3>
//             <Link href="/topics" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
//               See all
//             </Link>
//           </div>
//           <div className="flex flex-wrap gap-3 mb-8">
//             {topics.map((t) => (
//               <span
//                 key={t}
//                 className="inline-flex items-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer shadow-sm"
//               >
//                 #{t}
//               </span>
//             ))}
//           </div>

//           {/* Feature Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//             {featureCards.map((card) => (
//               <article
//                 key={card.title}
//                 className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
//               >
//                 <div className="h-48 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 border-b border-slate-200/70 dark:border-slate-700 flex items-center justify-center">
//                   <div className="text-indigo-500">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-12 w-12 opacity-70"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h10M4 18h16" />
//                     </svg>
//                   </div>
//                 </div>
//                 <div className="p-6">
//                   <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
//                     <span className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 px-2.5 py-1 font-medium">
//                       {card.badge}
//                     </span>
//                     <span>{card.date}</span>
//                     <span>•</span>
//                     <span>{card.read}</span>
//                   </div>
//                   <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-snug mb-3">
//                     {card.title}
//                   </h2>
//                   <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
//                     {card.excerpt}
//                   </p>
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex-shrink-0" />
//                     <span className="text-sm text-slate-600 dark:text-slate-400">By {card.author}</span>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Latest Articles (replaced content) */}
//           <div className="mb-12">
//             <div className="flex items-center justify-between mb-6">
//               <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Latest Articles</h3>
//               <Link href="/articles" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
//                 View all articles
//               </Link>
//             </div>

//             <div className="grid grid-cols-1 gap-4">
//               {latestArticles.map((a) => (
//                 <article
//                   key={a.title}
//                   className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200/70 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
//                 >
//                   <div className="flex items-start gap-4">
//                     <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="h-8 w-8 text-indigo-500 opacity-70"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                       >
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                     </div>
//                     <div className="flex-1">
//                       <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
//                         <span className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 px-2 py-1 font-medium">
//                           {a.badge}
//                         </span>
//                         <span>{a.date}</span>
//                         <span>•</span>
//                         <span>{a.read}</span>
//                       </div>
//                       <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
//                         {a.title}
//                       </h3>
//                       <p className="text-slate-600 dark:text-slate-300 text-sm">{a.excerpt}</p>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>

//           {/* Newsletter */}
//           <div className="rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-700 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 shadow-sm">
//             <div className="grid md:grid-cols-2">
//               <div className="p-6 md:p-8">
//                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Join Our Newsletter</h3>
//                 <p className="mt-2 text-slate-600 dark:text-slate-300">Get the latest insights delivered to your inbox</p>
//                 <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">You can unsubscribe anytime</p>
//                 <form className="mt-6 flex flex-col sm:flex-row gap-3">
//                   <input
//                     type="email"
//                     placeholder="Enter your email…"
//                     className="flex-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3.5 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
//                   />
//                   <button
//                     className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3.5 font-medium hover:from-indigo-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
//                     type="submit"
//                   >
//                     Subscribe
//                   </button>
//                 </form>
//               </div>
//               <div className="hidden md:flex bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-purple-500/10 items-center justify-center p-8">
//                 <div className="text-center">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-16 w-16 text-indigo-500 mx-auto opacity-80"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
//                   </svg>
//                   <p className="mt-4 text-slate-700 dark:text-slate-300 font-medium">
//                     Stay updated with our latest content
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT Sidebar */}
//         <aside className="lg:block">
//           <nav className="sticky top-24 space-y-8">
//             {/* Trending Topics Card */}
//             <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200/70 dark:border-slate-700">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
//                   Trending Topics
//                 </h3>
//                 <Link href="/topics" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
//                   See all
//                 </Link>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {topics.map((t) => (
//                   <Link
//                     key={t}
//                     href={`/topics/${t.toLowerCase().replace(/\s+/g, "-")}`}
//                     className="inline-flex items-center rounded-full bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
//                   >
//                     #{t}
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* eBook promo (non-trading) */}
//             <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl p-5 text-white">
//               <h4 className="font-medium mb-2">New eBook</h4>
//               <p className="text-sm text-indigo-100 mb-3">Design Systems Handbook (Free)</p>
//               <Link href="/ebook" className="text-sm text-white hover:text-indigo-100 font-medium inline-flex items-center">
//                 Download now <span className="ml-1">→</span>
//               </Link>
//             </div>

//             {/* Blog Topics */}
//             <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200/70 dark:border-slate-700">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
//                   Blog Topics
//                 </h3>
//                 <Link href="/blog" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
//                   See all
//                 </Link>
//               </div>
//               <ul className="space-y-3">
//                 {blogTopics.map((t) => (
//                   <li key={t}>
//                     <Link
//                       href={`/topics/${t.toLowerCase().replace(/\s+/g, "-")}`}
//                       className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center py-2 group"
//                     >
//                       <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 mr-3 group-hover:bg-indigo-500 transition-colors" />
//                       {t}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Guides & Tools */}
//             <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200/70 dark:border-slate-700">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
//                   Guides & Tools
//                 </h3>
//                 <Link href="/guides" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
//                   See all
//                 </Link>
//               </div>
//               <ul className="space-y-3">
//                 {guideTopics.map((t) => (
//                   <li key={t}>
//                     <Link
//                       href={`/guides/${t.toLowerCase().replace(/\s+/g, "-")}`}
//                       className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center py-2 group"
//                     >
//                       <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 mr-3 group-hover:bg-indigo-500 transition-colors" />
//                       {t}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </nav>
//         </aside>
//       </section>
//     </div>
//   );
// }