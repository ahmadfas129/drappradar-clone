import Link from "next/link";
import { Github, Twitter, Linkedin, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Tracking Your Crypto Journey</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join millions tracking DApps, NFTs, and DeFi protocols across all blockchains
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:shadow-xl transition-all"
            >
              Sign up for Free
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Connect Wallet
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">DappHub</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                    Rankings
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                    Portfolio Tracker
                  </Link>
                </li>
                <li>
                  <Link href="/nfts" className="text-gray-400 hover:text-white transition-colors">
                    NFT Explorer
                  </Link>
                </li>
                <li>
                  <Link href="/defi" className="text-gray-400 hover:text-white transition-colors">
                    DeFi Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/news" className="text-gray-400 hover:text-white transition-colors">
                    News & Insights
                  </Link>
                </li>
                <li>
                  <Link href="/api" className="text-gray-400 hover:text-white transition-colors">
                    API Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="text-gray-400 hover:text-white transition-colors">
                    Guides & Tutorials
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className="text-gray-400 hover:text-white transition-colors">
                    Crypto Glossary
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-gray-400 hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Blockchains</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/ethereum" className="text-gray-400 hover:text-white transition-colors">
                    Ethereum DApps
                  </Link>
                </li>
                <li>
                  <Link href="/bnb" className="text-gray-400 hover:text-white transition-colors">
                    BNB Chain DApps
                  </Link>
                </li>
                <li>
                  <Link href="/polygon" className="text-gray-400 hover:text-white transition-colors">
                    Polygon DApps
                  </Link>
                </li>
                <li>
                  <Link href="/solana" className="text-gray-400 hover:text-white transition-colors">
                    Solana DApps
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 DappHub. All rights reserved. Empowering the decentralized future.
              </div>
              <div className="flex space-x-6">
                <Link href="https://twitter.com/dapphub" target="_blank" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                  <Twitter size={20} />
                </Link>
                <Link href="https://discord.gg/dapphub" target="_blank" className="text-gray-400 hover:text-white transition-colors" aria-label="Discord">
                  <MessageSquare size={20} />
                </Link>
                <Link href="https://github.com/dapphub" target="_blank" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
                  <Github size={20} />
                </Link>
                <Link href="https://www.linkedin.com/company/dapphub" target="_blank" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
