"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Zap, Shield, Star } from "lucide-react";

const plans = [
  {
    id: 'free',
    name: 'Free Explorer',
    price: 0,
    interval: 'forever',
    description: 'Perfect for crypto enthusiasts getting started',
    features: [
      'Track up to 5 wallets',
      'Basic DApp analytics',
      'Top 100 rankings access',
      'Community updates',
      'Mobile responsive',
      'Email alerts',
    ],
    highlighted: false,
    icon: Zap,
    color: 'blue',
  },
  {
    id: 'pro',
    name: 'Pro Tracker',
    price: 29,
    interval: 'month',
    description: 'For serious traders and investors',
    features: [
      'Unlimited wallet tracking',
      'Advanced DApp analytics',
      'All rankings & insights',
      'Priority support',
      'API access',
      'Custom alerts',
      'Portfolio reports',
      'NFT tracking',
      'DeFi yield calculator',
    ],
    highlighted: true,
    icon: Star,
    color: 'purple',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    interval: 'month',
    description: 'For institutions and fund managers',
    features: [
      'Everything in Pro',
      'Unlimited API calls',
      'White-label solution',
      'Dedicated account manager',
      'Custom integrations',
      'Multi-user teams',
      'Advanced reporting',
      'Real-time data feeds',
      'SLA guarantee',
      'Priority development',
    ],
    highlighted: false,
    icon: Shield,
    color: 'red',
  },
];

export default function PricingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planId: string, planName: string, price: number) => {
    console.log('Subscribe clicked:', { planId, planName, price });
    
    // Free plan - redirect to signup if not logged in, dashboard if logged in
    if (price === 0) {
      console.log('Free plan selected');
      if (session) {
        router.push('/dashboard');
      } else {
        router.push('/signup');
      }
      return;
    }

    console.log('Creating Stripe checkout session (no auth required)...');
    setLoading(planId);

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: planId === 'pro' ? 'price_pro_monthly' : 'price_enterprise_monthly',
          planName: planName,
          customerEmail: session?.user?.email || '', // Optional email if logged in
        }),
      });

      const data = await response.json();
      console.log('API Response:', data);

      if (data.url) {
        console.log('Redirecting to Stripe:', data.url);
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      alert(error.message || 'Something went wrong. Check console for details.');
      setLoading(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track DApps, manage portfolios, and discover opportunities. Start free, upgrade when you need more.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan) => {
              const IconComponent = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all hover:scale-105 ${
                    plan.highlighted ? 'ring-4 ring-purple-500 transform scale-105' : ''
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="p-8">
                    <div className={`inline-flex p-3 rounded-lg bg-${plan.color}-100 mb-4`}>
                      <IconComponent className={`h-8 w-8 text-${plan.color}-600`} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    
                    <div className="mb-6">
                      <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                      <span className="text-gray-600">/{plan.interval}</span>
                    </div>

                    <button
                      onClick={() => handleSubscribe(plan.id, plan.name, plan.price)}
                      disabled={loading === plan.id}
                      className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                        plan.highlighted
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {loading === plan.id 
                        ? 'Redirecting to checkout...' 
                        : plan.price === 0 
                        ? 'Get Started Free' 
                        : 'Subscribe Now'}
                    </button>

                    <div className="mt-8 space-y-4">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Can I change plans later?</h3>
                <p className="text-gray-600">
                  Yes! Upgrade or downgrade anytime. Your billing adjusts automatically with no penalties.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">What blockchains do you support?</h3>
                <p className="text-gray-600">
                  We support 50+ blockchains including Ethereum, BNB Chain, Polygon, Solana, Avalanche, and more.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Is my wallet data secure?</h3>
                <p className="text-gray-600">
                  Yes! We only track public blockchain data. We never ask for private keys or access to your funds.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Do you offer API access?</h3>
                <p className="text-gray-600">
                  Pro and Enterprise plans include full API access to all our DApp and blockchain data.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Track the Decentralized Future?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join millions tracking DApps, NFTs, and DeFi across all blockchains.
            </p>
            <button
              onClick={() => session ? router.push('/dashboard') : router.push('/signup')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              {session ? 'Go to Dashboard' : 'Start Free Today'}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
