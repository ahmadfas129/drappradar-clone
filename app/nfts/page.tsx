"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, Image as ImageIcon, ExternalLink, Filter } from "lucide-react";

export default function NFTsPage() {
  const [selectedChain, setSelectedChain] = useState("All");
  
  const chains = ["All", "Ethereum", "Solana", "Polygon", "BNB Chain"];
  
  const nftCollections = [
    { name: "Bored Ape Yacht Club", floor: 45.2, volume: 1234.5, change: 5.3, items: 10000, icon: "🐵", chain: "Ethereum" },
    { name: "CryptoPunks", floor: 89.5, volume: 2345.6, change: -2.1, items: 10000, icon: "👾", chain: "Ethereum" },
    { name: "Azuki", floor: 12.8, volume: 890.3, change: 12.5, items: 10000, icon: "👹", chain: "Ethereum" },
    { name: "Pudgy Penguins", floor: 8.9, volume: 567.8, change: 3.7, items: 8888, icon: "🐧", chain: "Ethereum" },
    { name: "DeGods", floor: 156.3, volume: 678.9, change: -5.2, items: 10000, icon: "😈", chain: "Solana" },
    { name: "Okay Bears", floor: 23.4, volume: 234.5, change: 8.1, items: 10000, icon: "🐻", chain: "Solana" },
    { name: "Cool Cats", floor: 2.3, volume: 123.4, change: 1.9, items: 9999, icon: "😺", chain: "Polygon" },
    { name: "PancakeSquad", floor: 5.6, volume: 456.7, change: 4.2, items: 10000, icon: "🥞", chain: "BNB Chain" },
  ];

  const filteredCollections = selectedChain === "All" 
    ? nftCollections 
    : nftCollections.filter(nft => nft.chain === selectedChain);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <ImageIcon className="w-12 h-12 text-white" />
              <h1 className="text-4xl font-bold text-white">NFT Rankings</h1>
            </div>
            <p className="text-xl text-purple-100">Discover and track top NFT collections across all blockchains</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Total Volume 24h</div>
              <div className="text-2xl font-bold text-gray-900">$45.6M</div>
              <div className="text-sm text-green-600 font-medium">+8.2%</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Collections</div>
              <div className="text-2xl font-bold text-gray-900">25,847</div>
              <div className="text-sm text-gray-500">Active</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Avg Floor Price</div>
              <div className="text-2xl font-bold text-gray-900">5.8 ETH</div>
              <div className="text-sm text-red-600 font-medium">-3.1%</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-sm text-gray-600 mb-2">Sales 24h</div>
              <div className="text-2xl font-bold text-gray-900">12,456</div>
              <div className="text-sm text-green-600 font-medium">+15.3%</div>
            </div>
          </div>

          {/* Filter Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Filter className="w-6 h-6" />
                Filter Collections
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {chains.map((chain) => (
                <button
                  key={chain}
                  onClick={() => setSelectedChain(chain)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedChain === chain
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {chain}
                </button>
              ))}
            </div>
          </div>

          {/* NFT Collections Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Collection</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Chain</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Floor Price</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Volume 24h</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">24h Change</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Items</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredCollections.map((collection, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">#{idx + 1}</span>
                          {idx < 3 && <TrendingUp className="w-4 h-4 text-green-500" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-2xl">
                            {collection.icon}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{collection.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {collection.chain}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                        {collection.floor} ETH
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                        ${collection.volume.toFixed(1)}K
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className={`font-medium ${collection.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {collection.change >= 0 ? '+' : ''}{collection.change}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-gray-900">
                        {collection.items.toLocaleString()}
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
        </div>
      </main>
      <Footer />
    </>
  );
}
