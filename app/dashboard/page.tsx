"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Wallet, TrendingUp, Activity, Heart } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Welcome back, {session.user?.name || session.user?.email}!
            </h1>
            <p className="text-xl text-blue-100">Your personal crypto dashboard</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-medium">Watchlist</h3>
                <Heart className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900">12</div>
              <div className="text-sm text-gray-500">DApps tracked</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-medium">Portfolio Value</h3>
                <Wallet className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900">$0.00</div>
              <div className="text-sm text-gray-500">Connect wallet</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-medium">Activity</h3>
                <Activity className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">Recent transactions</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-medium">Insights</h3>
                <TrendingUp className="w-5 h-5 text-purple-500" />
              </div>
              <div className="text-3xl font-bold text-gray-900">5</div>
              <div className="text-sm text-gray-500">New opportunities</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/portfolio"
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all text-center group"
              >
                <Wallet className="w-12 h-12 mx-auto mb-3 text-blue-600 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-900 mb-2">Track Portfolio</h3>
                <p className="text-sm text-gray-600">Monitor your crypto assets</p>
              </Link>

              <Link
                href="/nfts"
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-lg transition-all text-center group"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">🖼️</div>
                <h3 className="font-bold text-gray-900 mb-2">Browse NFTs</h3>
                <p className="text-sm text-gray-600">Discover top collections</p>
              </Link>

              <Link
                href="/defi"
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:shadow-lg transition-all text-center group"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">💰</div>
                <h3 className="font-bold text-gray-900 mb-2">Explore DeFi</h3>
                <p className="text-sm text-gray-600">Find best yields</p>
              </Link>
            </div>
          </div>

          {/* Account Info */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Information</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Email</span>
                <span className="font-medium text-gray-900">{session.user?.email}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Name</span>
                <span className="font-medium text-gray-900">{session.user?.name || "Not set"}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Account Type</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {session.user?.role === 'admin' ? 'Administrator' : 'Free User'}
                </span>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
