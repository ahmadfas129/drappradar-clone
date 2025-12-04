"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Wallet, TrendingUp, TrendingDown, DollarSign, Coins, Image as ImageIcon, Plus } from "lucide-react";

export default function PortfolioPage() {
  const [walletAddress, setWalletAddress] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  const portfolioData = {
    totalValue: 45678.89,
    change24h: 5.23,
    tokens: [
      { name: "Ethereum", symbol: "ETH", balance: 12.5, value: 25000, change: 3.2, logo: "⟠" },
      { name: "BNB", symbol: "BNB", balance: 45.2, value: 12000, change: -1.5, logo: "💎" },
      { name: "Polygon", symbol: "MATIC", balance: 5000, value: 4500, change: 8.7, logo: "🔷" },
      { name: "Uniswap", symbol: "UNI", balance: 250, value: 1875, change: 2.1, logo: "🦄" },
    ],
    nfts: [
      { name: "Bored Ape #1234", collection: "BAYC", value: 89.5, image: "🐵" },
      { name: "CryptoPunk #5678", collection: "CryptoPunks", value: 45.2, image: "👾" },
      { name: "Azuki #9012", collection: "Azuki", value: 12.8, image: "👹" },
    ]
  };

  const handleConnect = () => {
    setIsConnected(true);
    setWalletAddress("0x742d35Cc6634C0532925a3b844Bc9e7595f35Bd");
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-white mb-4">Portfolio Tracker</h1>
            <p className="text-xl text-blue-100">Track all your crypto assets in one place</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!isConnected ? (
            /* Connect Wallet View */
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-12 h-12 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect Your Wallet</h2>
                <p className="text-gray-600 mb-8">
                  Connect your wallet to track your entire crypto portfolio across multiple blockchains
                </p>
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Or enter wallet address..."
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none mb-4"
                  />
                  <button
                    onClick={handleConnect}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all"
                  >
                    Connect Wallet
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                    <div className="text-3xl mb-2">🦊</div>
                    <div className="text-sm font-medium">MetaMask</div>
                  </button>
                  <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                    <div className="text-3xl mb-2">💼</div>
                    <div className="text-sm font-medium">WalletConnect</div>
                  </button>
                  <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                    <div className="text-3xl mb-2">🔐</div>
                    <div className="text-sm font-medium">Coinbase</div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Portfolio Dashboard */
            <>
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-600 font-medium">Total Value</h3>
                    <DollarSign className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    ${portfolioData.totalValue.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+{portfolioData.change24h}%</span>
                    <span className="text-gray-500 text-sm">24h</span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-600 font-medium">Tokens</h3>
                    <Coins className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {portfolioData.tokens.length}
                  </div>
                  <div className="text-gray-500 text-sm">Across 4 chains</div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-600 font-medium">NFTs</h3>
                    <ImageIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {portfolioData.nfts.length}
                  </div>
                  <div className="text-gray-500 text-sm">Collections</div>
                </div>
              </div>

              {/* Tokens Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Tokens</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Token
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-gray-200">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Asset</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Balance</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Value</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">24h Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolioData.tokens.map((token, idx) => (
                        <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl">
                                {token.logo}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{token.name}</div>
                                <div className="text-sm text-gray-500">{token.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-gray-900">
                            {token.balance} {token.symbol}
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-gray-900">
                            ${token.value.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <span className={`font-medium ${token.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {token.change >= 0 ? '+' : ''}{token.change}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* NFTs Section */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">NFT Collection</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {portfolioData.nfts.map((nft, idx) => (
                    <div key={idx} className="border-2 border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all">
                      <div className="bg-gradient-to-br from-blue-100 to-purple-100 h-48 flex items-center justify-center text-6xl">
                        {nft.image}
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-gray-900 mb-1">{nft.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{nft.collection}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Floor Price</span>
                          <span className="font-bold text-gray-900">{nft.value} ETH</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
