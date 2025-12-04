"use client";

import { TrendingUp, TrendingDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface DApp {
  id: number;
  name: string;
  description: string;
  category: string;
  blockchain: string;
  logo: string;
  volume_24h: number;
  users_24h: number;
  transactions_24h: number;
  balance: number;
  rank: number;
  website_url: string;
}

export default function DAppRankings() {
  const [dapps, setDapps] = useState<DApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "DeFi", "Games", "Marketplaces", "Social", "Exchanges"];

  useEffect(() => {
    // In a real app, this would fetch from an API
    const sampleDApps: DApp[] = [
      { id: 1, name: "Uniswap", description: "Leading DEX", category: "DeFi", blockchain: "Ethereum", logo: "🦄", volume_24h: 1234567890, users_24h: 45230, transactions_24h: 123456, balance: 8900000000, rank: 1, website_url: "https://uniswap.org" },
      { id: 2, name: "OpenSea", description: "NFT Marketplace", category: "Marketplaces", blockchain: "Ethereum", logo: "🌊", volume_24h: 987654321, users_24h: 32100, transactions_24h: 98765, balance: 5600000000, rank: 2, website_url: "https://opensea.io" },
      { id: 3, name: "PancakeSwap", description: "DEX on BNB", category: "DeFi", blockchain: "BNB", logo: "🥞", volume_24h: 876543210, users_24h: 28900, transactions_24h: 87654, balance: 4500000000, rank: 3, website_url: "https://pancakeswap.finance" },
      { id: 4, name: "Axie Infinity", description: "P2E Game", category: "Games", blockchain: "Ronin", logo: "🎮", volume_24h: 765432109, users_24h: 25600, transactions_24h: 76543, balance: 3400000000, rank: 4, website_url: "https://axieinfinity.com" },
      { id: 5, name: "Aave", description: "Lending Protocol", category: "DeFi", blockchain: "Ethereum", logo: "👻", volume_24h: 654321098, users_24h: 22300, transactions_24h: 65432, balance: 2800000000, rank: 5, website_url: "https://aave.com" },
      { id: 6, name: "Curve Finance", description: "Stablecoin DEX", category: "DeFi", blockchain: "Ethereum", logo: "📈", volume_24h: 543210987, users_24h: 19800, transactions_24h: 54321, balance: 2200000000, rank: 6, website_url: "https://curve.fi" },
      { id: 7, name: "Magic Eden", description: "Solana NFTs", category: "Marketplaces", blockchain: "Solana", logo: "✨", volume_24h: 432109876, users_24h: 17200, transactions_24h: 43210, balance: 1800000000, rank: 7, website_url: "https://magiceden.io" },
      { id: 8, name: "Compound", description: "Money Market", category: "DeFi", blockchain: "Ethereum", logo: "💰", volume_24h: 321098765, users_24h: 14500, transactions_24h: 32109, balance: 1500000000, rank: 8, website_url: "https://compound.finance" },
    ];
    
    setDapps(sampleDApps);
    setLoading(false);
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
  };

  const filteredDapps = selectedCategory === "All" 
    ? dapps 
    : dapps.filter(dapp => dapp.category === selectedCategory);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Top Ranked DApps</h2>
          <p className="text-gray-600 mb-6">Discover the most popular decentralized applications across all blockchains</p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Rankings Table */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">DApp</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Blockchain</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Volume 24h</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Users 24h</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Balance</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDapps.map((dapp, index) => (
                  <tr key={dapp.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">#{dapp.rank}</span>
                        {index < 3 && (
                          <TrendingUp className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl">
                          {dapp.logo}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{dapp.name}</div>
                          <div className="text-sm text-gray-500">{dapp.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        {dapp.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                        {dapp.blockchain}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                      {formatNumber(dapp.volume_24h)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                      {formatNumber(dapp.users_24h)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                      {formatNumber(dapp.balance)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <a
                        href={dapp.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
                      >
                        View
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/rankings"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
          >
            View All Rankings
            <TrendingUp className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
