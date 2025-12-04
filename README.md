# DappHub - DappRadar Clone

A complete production-ready clone of DappRadar.com built with Next.js 14, TypeScript, Tailwind CSS, and SQLite.

## 🚀 Features

- ✅ **Complete Authentication System** - Login/Signup with NextAuth
- ✅ **Admin Dashboard** - Protected admin panel with analytics
- ✅ **DApp Rankings** - Track and rank decentralized applications
- ✅ **Portfolio Tracker** - Monitor crypto assets and NFTs
- ✅ **NFT Rankings** - Browse top NFT collections
- ✅ **DeFi Dashboard** - Track TVL, APY, and protocols
- ✅ **News Section** - Latest crypto news and insights
- ✅ **Pricing Page** - Subscription plans with Stripe integration
- ✅ **Responsive Design** - Mobile-friendly across all devices
- ✅ **Animations & Effects** - Modern UI with smooth transitions

## 🔐 Admin Credentials

- **Email**: `admin@dapphub.com`
- **Password**: `@Abc123456`

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)
- **Authentication**: NextAuth.js
- **Icons**: Lucide React
- **Payments**: Stripe

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Pages

- `/` - Homepage with rankings and stats
- `/admin` - Admin dashboard (protected)
- `/portfolio` - Portfolio tracker
- `/nfts` - NFT rankings
- `/defi` - DeFi protocols
- `/news` - Crypto news
- `/pricing` - Subscription plans
- `/login` - User login
- `/signup` - User registration

## 📊 Database

The SQLite database includes:
- **Users** - Authentication and roles
- **DApps** - 8 sample decentralized applications
- **News** - 4 sample news articles
- **Portfolios** - User wallet tracking

## 🎨 Customization

All components are in the `/components` directory and can be easily customized. The color scheme uses Tailwind's blue-purple gradient theme matching DappRadar's branding.

## 📝 Environment Variables

Create a `.env.local` file with:

```
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=./database.db
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

## 🚀 Deployment

This project can be deployed to:
- Vercel
- Netlify
- Any Node.js hosting platform

## 📄 License

MIT
