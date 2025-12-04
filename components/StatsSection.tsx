"use client";

import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      title: "Total Market Cap",
      value: "$2.1T",
      change: "+5.23%",
      isPositive: true,
      icon: DollarSign,
      color: "blue"
    },
    {
      title: "24h Volume",
      value: "$127B",
      change: "+12.5%",
      isPositive: true,
      icon: Activity,
      color: "purple"
    },
    {
      title: "Active Wallets",
      value: "8.4M",
      change: "-2.1%",
      isPositive: false,
      icon: TrendingUp,
      color: "green"
    },
    {
      title: "DApps Online",
      value: "10,847",
      change: "+3.8%",
      isPositive: true,
      icon: TrendingUp,
      color: "orange"
    }
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                  stat.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {stat.isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{stat.change}</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
