import Database from 'better-sqlite3';
import { hashSync } from 'bcryptjs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.db');
const db = new Database(dbPath);

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS dapps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    blockchain TEXT,
    logo TEXT,
    volume_24h REAL,
    users_24h INTEGER,
    transactions_24h INTEGER,
    balance REAL,
    rank INTEGER,
    website_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    excerpt TEXT,
    content TEXT,
    image TEXT,
    author TEXT,
    category TEXT,
    published_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS portfolios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    wallet_address TEXT,
    balance REAL,
    nfts_count INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Create admin user if not exists
const adminEmail = 'admin@dapphub.com';
const adminPassword = '@Abc123456';
const adminExists = db.prepare('SELECT * FROM users WHERE email = ?').get(adminEmail);

if (!adminExists) {
  const hashedAdminPassword = hashSync(adminPassword, 10);
  db.prepare('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)').run(
    adminEmail,
    hashedAdminPassword,
    'Admin User',
    'admin'
  );
  console.log('✅ Admin user created successfully');
}

export interface User {
  id: number;
  email: string;
  password: string;
  name?: string;
  role: string;
  created_at: string;
}

export function createUser(email: string, password: string, name?: string, role: string = 'user'): User | null {
  try {
    const hashedPassword = hashSync(password, 10);
    const stmt = db.prepare('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)');
    const result = stmt.run(email, hashedPassword, name || null, role);
    
    return getUserById(result.lastInsertRowid as number);
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}

export function getUserByEmail(email: string): User | null {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email) as User | null;
}

export function getUserById(id: number): User | null {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  return stmt.get(id) as User | null;
}

export function getAllUsers(): User[] {
  const stmt = db.prepare('SELECT * FROM users ORDER BY created_at DESC');
  return stmt.all() as User[];
}

// DApp functions
export interface DApp {
  id: number;
  name: string;
  description?: string;
  category: string;
  blockchain: string;
  logo?: string;
  volume_24h: number;
  users_24h: number;
  transactions_24h: number;
  balance: number;
  rank: number;
  website_url?: string;
  created_at: string;
}

export function getAllDApps(): DApp[] {
  const stmt = db.prepare('SELECT * FROM dapps ORDER BY rank ASC');
  return stmt.all() as DApp[];
}

export function getDAppById(id: number): DApp | null {
  const stmt = db.prepare('SELECT * FROM dapps WHERE id = ?');
  return stmt.get(id) as DApp | null;
}

// News functions
export interface News {
  id: number;
  title: string;
  excerpt?: string;
  content?: string;
  image?: string;
  author: string;
  category: string;
  published_at: string;
}

export function getAllNews(): News[] {
  const stmt = db.prepare('SELECT * FROM news ORDER BY published_at DESC');
  return stmt.all() as News[];
}

export function getNewsById(id: number): News | null {
  const stmt = db.prepare('SELECT * FROM news WHERE id = ?');
  return stmt.get(id) as News | null;
}

// Seed sample DApps data
const dappsCount = db.prepare('SELECT COUNT(*) as count FROM dapps').get() as { count: number };
if (dappsCount.count === 0) {
  const sampleDApps = [
    { name: 'Uniswap', description: 'Leading decentralized exchange on Ethereum', category: 'DeFi', blockchain: 'Ethereum', logo: '/images/uniswap.png', volume_24h: 1234567890, users_24h: 45230, transactions_24h: 123456, balance: 8900000000, rank: 1, website_url: 'https://uniswap.org' },
    { name: 'OpenSea', description: 'Largest NFT marketplace', category: 'Marketplaces', blockchain: 'Ethereum', logo: '/images/opensea.png', volume_24h: 987654321, users_24h: 32100, transactions_24h: 98765, balance: 5600000000, rank: 2, website_url: 'https://opensea.io' },
    { name: 'PancakeSwap', description: 'Popular DEX on BNB Chain', category: 'DeFi', blockchain: 'BNB', logo: '/images/pancakeswap.png', volume_24h: 876543210, users_24h: 28900, transactions_24h: 87654, balance: 4500000000, rank: 3, website_url: 'https://pancakeswap.finance' },
    { name: 'Axie Infinity', description: 'Play-to-earn blockchain game', category: 'Games', blockchain: 'Ronin', logo: '/images/axie.png', volume_24h: 765432109, users_24h: 25600, transactions_24h: 76543, balance: 3400000000, rank: 4, website_url: 'https://axieinfinity.com' },
    { name: 'Aave', description: 'Decentralized lending protocol', category: 'DeFi', blockchain: 'Ethereum', logo: '/images/aave.png', volume_24h: 654321098, users_24h: 22300, transactions_24h: 65432, balance: 2800000000, rank: 5, website_url: 'https://aave.com' },
    { name: 'Curve Finance', description: 'Stablecoin exchange optimized', category: 'DeFi', blockchain: 'Ethereum', logo: '/images/curve.png', volume_24h: 543210987, users_24h: 19800, transactions_24h: 54321, balance: 2200000000, rank: 6, website_url: 'https://curve.fi' },
    { name: 'Magic Eden', description: 'Leading Solana NFT marketplace', category: 'Marketplaces', blockchain: 'Solana', logo: '/images/magiceden.png', volume_24h: 432109876, users_24h: 17200, transactions_24h: 43210, balance: 1800000000, rank: 7, website_url: 'https://magiceden.io' },
    { name: 'Compound', description: 'Algorithmic money market protocol', category: 'DeFi', blockchain: 'Ethereum', logo: '/images/compound.png', volume_24h: 321098765, users_24h: 14500, transactions_24h: 32109, balance: 1500000000, rank: 8, website_url: 'https://compound.finance' },
  ];

  const insertDApp = db.prepare('INSERT INTO dapps (name, description, category, blockchain, logo, volume_24h, users_24h, transactions_24h, balance, rank, website_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
  sampleDApps.forEach(dapp => {
    insertDApp.run(dapp.name, dapp.description, dapp.category, dapp.blockchain, dapp.logo, dapp.volume_24h, dapp.users_24h, dapp.transactions_24h, dapp.balance, dapp.rank, dapp.website_url);
  });
  console.log('✅ Sample DApps created successfully');
}

// Seed sample news data
const newsCount = db.prepare('SELECT COUNT(*) as count FROM news').get() as { count: number };
if (newsCount.count === 0) {
  const sampleNews = [
    { title: 'Ethereum Merge Successfully Completed', excerpt: 'The Ethereum network has successfully transitioned to Proof of Stake', content: 'Full article content...', image: '/images/news1.jpg', author: 'John Doe', category: 'Blockchain' },
    { title: 'DeFi TVL Reaches All-Time High', excerpt: 'Total Value Locked in DeFi protocols surpasses $100 billion', content: 'Full article content...', image: '/images/news2.jpg', author: 'Jane Smith', category: 'DeFi' },
    { title: 'New NFT Gaming Platform Launches', excerpt: 'Revolutionary play-to-earn platform debuts with exclusive collection', content: 'Full article content...', image: '/images/news3.jpg', author: 'Mike Johnson', category: 'Gaming' },
    { title: 'Major Exchange Lists New DeFi Tokens', excerpt: 'Leading cryptocurrency exchange adds support for 15 new tokens', content: 'Full article content...', image: '/images/news4.jpg', author: 'Sarah Williams', category: 'Exchange' },
  ];

  const insertNews = db.prepare('INSERT INTO news (title, excerpt, content, image, author, category) VALUES (?, ?, ?, ?, ?, ?)');
  sampleNews.forEach(news => {
    insertNews.run(news.title, news.excerpt, news.content, news.image, news.author, news.category);
  });
  console.log('✅ Sample news created successfully');
}

export default db;
