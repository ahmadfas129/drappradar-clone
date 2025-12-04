"use client";

import { Calendar, User, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function NewsSection() {
  const newsArticles = [
    {
      id: 1,
      title: "Ethereum Merge Successfully Completed: A New Era of Sustainability",
      excerpt: "The Ethereum network has successfully transitioned to Proof of Stake, marking a historic moment in blockchain technology and reducing energy consumption by 99.95%.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
      author: "Sarah Chen",
      date: "2 hours ago",
      category: "Blockchain",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "DeFi TVL Reaches All-Time High of $100 Billion",
      excerpt: "Total Value Locked in DeFi protocols surpasses $100 billion milestone, signaling continued growth and adoption of decentralized finance applications.",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=400&fit=crop",
      author: "Michael Rodriguez",
      date: "5 hours ago",
      category: "DeFi",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "New NFT Gaming Platform Launches with $50M Funding",
      excerpt: "Revolutionary play-to-earn platform debuts with exclusive collection and celebrity partnerships, backed by top-tier venture capital firms.",
      image: "https://images.unsplash.com/photo-1625806786037-2af608423424?w=800&h=400&fit=crop",
      author: "Emily Watson",
      date: "1 day ago",
      category: "Gaming",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Major Exchange Lists 15 New DeFi Tokens",
      excerpt: "Leading cryptocurrency exchange adds support for 15 new tokens, expanding trading options for millions of users worldwide.",
      image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=400&fit=crop",
      author: "David Kim",
      date: "2 days ago",
      category: "Exchange",
      readTime: "3 min read"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              <span>Latest Updates</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry News & Insights</h2>
            <p className="text-xl text-gray-600">Stay updated with the latest developments in the crypto space</p>
          </div>
          <Link
            href="/news"
            className="hidden md:flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-medium transition-all"
          >
            View All News
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsArticles.map((article, index) => (
            <article
              key={article.id}
              className={`group ${
                index === 0 ? 'md:col-span-2' : ''
              } bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100`}
            >
              <div className={`${index === 0 ? 'md:flex' : ''}`}>
                {/* Image */}
                <div className={`relative overflow-hidden ${index === 0 ? 'md:w-1/2' : ''}`}>
                  <div className="relative h-64 w-full bg-gradient-to-br from-blue-100 to-purple-100">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                      {article.category === "Blockchain" && "⛓️"}
                      {article.category === "DeFi" && "💰"}
                      {article.category === "Gaming" && "🎮"}
                      {article.category === "Exchange" && "🔄"}
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-semibold">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 ${index === 0 ? 'md:w-1/2 flex flex-col justify-center' : ''}`}>
                  <h3 className={`font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors ${
                    index === 0 ? 'text-2xl md:text-3xl' : 'text-xl'
                  }`}>
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <span className="text-blue-600 font-medium">{article.readTime}</span>
                  </div>

                  {/* Read More Link */}
                  <Link
                    href={`/news/${article.id}`}
                    className="mt-4 inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold"
          >
            View All News
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
