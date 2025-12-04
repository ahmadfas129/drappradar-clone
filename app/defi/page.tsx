"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, DollarSign, Users, Activity, ExternalLink } from "lucide-react";

export default function DeFiPage() {
  const defiProtocols = [
    { name: "Uniswap", tvl: 4.5, volume: 1.2, users: 125000, apy: 15.6, category: "DEX", logo: "🦄", chain: "Ethereum" },
    { name: "Aave", tvl: 8.9, volume: 0.8, users: 89000, apy: 8.3, category: "Lending", logo: "👻", chain: "Ethereum" },
    { name: "Curve", tvl: 6.7, volume: 2.1, users: 67000, apy: 12.4, category: "DEX", logo: "📈", chain: "Ethereum" },
    { name: "PancakeSwap", tvl: 3.2, volume: 0.9, users: 234000, apy: 18.9, category: "DEX", logo: "🥞", chain: "BNB" },
    { name: "MakerDAO", tvl: 7.8, volume: 0.4, users: 45000, apy: 5.2, category: "Lending", logo: "💚", chain: "Ethereum" },
    { name: "Compound", tvl: 2.9, volume: 0.6, users: 34000, apy: 7.8, category: "Lending", logo: "💰", chain: "Ethereum" },
    { name: "SushiSwap", tvl: 1.8, volume: 0.5, users: 78000, apy: 22.3, category: "DEX", logo: "🍣", chain: "Multi" },
    { name: "Balancer", tvl: 1.2, volume: 0.3, users: 23000, apy: 14.7, category: "DEX", logo: "⚖️", chain: "Ethereum" },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-12 h-12 text-white" />
              <h1 className="text-4xl font-bold text-white">DeFi Rankings</h1>
            </div>
            <p className="text-xl text-green-100">Track total value locked, volume, and yields across DeFi protocols</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Total Value Locked</div>
              <div className="text-2xl font-bold text-gray-900">$89.5B</div>
              <div className="text-sm text-green-600 font-medium">+5.2%</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">24h Volume</div>
              <div className="text-2xl font-bold text-gray-900">$12.3B</div>
              <div className="text-sm text-green-600 font-medium">+12.8%</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Active Users</div>
              <div className="text-2xl font-bold text-gray-900">2.4M</div>
              <div className="text-sm text-gray-500">24h</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Avg APY</div>
              <div className="text-2xl font-bold text-gray-900">13.2%</div>
              <div className="text-sm text-green-600 font-medium">+2.1%</div>
            </div>
          </div>

          {/* DeFi Protocols Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Top DeFi Protocols</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Protocol</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Chain</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">TVL</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">24h Volume</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Users 24h</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">APY</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {defiProtocols.map((protocol, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">#{idx + 1}</span>
                          {idx < 3 && <TrendingUp className="w-4 h-4 text-green-500" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center text-2xl">
                            {protocol.logo}
                          </div>
                          <div className="font-semibold text-gray-900">{protocol.name}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          {protocol.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {protocol.chain}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900">
                        ${protocol.tvl.toFixed(1)}B
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                        ${protocol.volume.toFixed(1)}B
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                        {protocol.users.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className="font-bold text-green-600">
                          {protocol.apy}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium">
                          View
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Popular DeFi Strategies */}
          <div className="mt-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Start Earning with DeFi</h2>
            <p className="text-xl opacity-90 mb-6">
              Explore yield farming, liquidity providing, and lending opportunities across top protocols
            </p>
            <button className="px-8 py-4 bg-white text-green-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Explore Strategies
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
