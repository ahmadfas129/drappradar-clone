"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function NewsPage() {
  const categories = ["All", "Blockchain", "DeFi", "NFTs", "Gaming", "Regulation", "Market Analysis"];
  
  const allNews = [
    { id: 1, title: "Ethereum Merge Successfully Completed: A New Era Begins", excerpt: "The Ethereum network has successfully transitioned to Proof of Stake", image: "⛓️", author: "Sarah Chen", date: "2 hours ago", category: "Blockchain", featured: true },
    { id: 2, title: "DeFi TVL Reaches All-Time High of $100 Billion", excerpt: "Total Value Locked in DeFi protocols surpasses historic milestone", image: "💰", author: "Michael Rodriguez", date: "5 hours ago", category: "DeFi", featured: true },
    { id: 3, title: "New NFT Gaming Platform Launches with $50M Funding", excerpt: "Revolutionary play-to-earn platform debuts with exclusive celebrity partnerships", image: "🎮", author: "Emily Watson", date: "1 day ago", category: "Gaming", featured: false },
    { id: 4, title: "SEC Approves First Bitcoin Spot ETF", excerpt: "Major milestone for cryptocurrency adoption in traditional markets", image: "📊", author: "David Kim", date: "2 days ago", category: "Regulation", featured: false },
    { id: 5, title: "Layer 2 Solutions See 300% Growth in User Activity", excerpt: "Scaling solutions attracting millions of new users seeking lower fees", image: "🚀", author: "Lisa Johnson", date: "3 days ago", category: "Blockchain", featured: false },
    { id: 6, title: "Top 10 DApps by User Growth in Q4 2024", excerpt: "Analysis of fastest-growing decentralized applications", image: "📈", author: "James Miller", date: "4 days ago", category: "Market Analysis", featured: false },
    { id: 7, title: "NFT Market Shows Signs of Recovery", excerpt: "Trading volumes up 45% as collectors return to marketplaces", image: "🎨", author: "Amanda Lee", date: "5 days ago", category: "NFTs", featured: false },
    { id: 8, title: "Cross-Chain Bridges Hit $2B in Daily Volume", excerpt: "Interoperability solutions driving significant capital flows", image: "🌉", author: "Robert Chang", date: "6 days ago", category: "DeFi", featured: false },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-12 h-12 text-white" />
              <h1 className="text-4xl font-bold text-white">Crypto News & Insights</h1>
            </div>
            <p className="text-xl text-indigo-100">Stay updated with the latest developments in blockchain and DeFi</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-lg font-medium bg-white hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-500 transition-all"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured News */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {allNews.filter(n => n.featured).map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="relative h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-8xl">
                    {article.image}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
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
                    </div>
                    <Link
                      href={`/news/${article.id}`}
                      className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* All News */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {allNews.filter(n => !n.featured).map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-6xl">
                    {article.image}
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-semibold">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <Link
                      href={`/news/${article.id}`}
                      className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:gap-3 transition-all"
                    >
                      Read More
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-12 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
            <p className="text-xl opacity-90 mb-6">
              Subscribe to our newsletter for daily crypto news and insights
            </p>
            <div className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                placeholder="Enter your email..."
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              />
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
