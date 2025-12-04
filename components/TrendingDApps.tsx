"use client";

import { TrendingUp, Users, Activity, ExternalLink } from "lucide-react";

export default function TrendingDApps() {
  const trendingDApps = [
    {
      id: 1,
      name: "Blur",
      category: "NFT",
      icon: "🌪️",
      change: "+245%",
      users: "125K",
      volume: "$45M",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "GMX",
      category: "DeFi",
      icon: "📊",
      change: "+189%",
      users: "89K",
      volume: "$32M",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      name: "Parallel",
      category: "Gaming",
      icon: "🎮",
      change: "+156%",
      users: "67K",
      volume: "$28M",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      name: "Friend.tech",
      category: "Social",
      icon: "👥",
      change: "+142%",
      users: "54K",
      volume: "$24M",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Trending Now</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Fastest Growing DApps</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the hottest decentralized applications gaining traction right now
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingDApps.map((dapp) => (
            <div
              key={dapp.id}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${dapp.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${dapp.gradient} flex items-center justify-center text-3xl shadow-lg`}>
                    {dapp.icon}
                  </div>
                  <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {dapp.change}
                  </div>
                </div>

                {/* Name and Category */}
                <h3 className="text-xl font-bold text-gray-900 mb-1">{dapp.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{dapp.category}</p>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Users 24h</span>
                    </div>
                    <span className="font-semibold text-gray-900">{dapp.users}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm">Volume 24h</span>
                    </div>
                    <span className="font-semibold text-gray-900">{dapp.volume}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full py-2 bg-gray-100 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 text-gray-700 group-hover:text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2">
                  Explore
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="mt-12 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            View All Trending DApps
          </button>
        </div>
      </div>
    </section>
  );
}
