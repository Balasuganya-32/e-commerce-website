// Run with: node seed.js
// Populates the database with sample products for demo purposes.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const sampleProducts = [
  {
    title: 'Wireless Bluetooth Headphones',
    description: 'Over-ear wireless headphones with noise cancellation and 30-hour battery life.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    rating: 4.5,
    stock: 50,
  },
  {
    title: 'Smartwatch Series 5',
    description: 'Fitness tracking smartwatch with heart rate monitor and GPS.',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    rating: 4.2,
    stock: 30,
  },
  {
    title: "Men's Casual Sneakers",
    description: 'Comfortable everyday sneakers with breathable mesh fabric.',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Fashion',
    rating: 4.0,
    stock: 100,
  },
  {
    title: "Women's Leather Handbag",
    description: 'Elegant genuine leather handbag with adjustable strap.',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    category: 'Fashion',
    rating: 4.7,
    stock: 40,
  },
  {
    title: 'Non-Stick Frying Pan Set',
    description: '3-piece non-stick frying pan set, suitable for all stovetops.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1584990347449-a5d9f800a783?w=500',
    category: 'Home & Kitchen',
    rating: 4.3,
    stock: 60,
  },
  {
    title: 'Automatic Coffee Maker',
    description: 'Programmable drip coffee maker with 12-cup capacity.',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    category: 'Home & Kitchen',
    rating: 4.1,
    stock: 25,
  },
  {
    title: 'The Pragmatic Programmer',
    description: 'A classic book for software developers covering best practices.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    category: 'Books',
    rating: 4.8,
    stock: 80,
  },
  {
    title: 'Atomic Habits',
    description: 'Bestselling book on building good habits and breaking bad ones.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    category: 'Books',
    rating: 4.9,
    stock: 120,
  },
  {
    title: 'Yoga Mat with Carry Strap',
    description: 'Eco-friendly non-slip yoga mat, 6mm thick, includes carry strap.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    category: 'Sports',
    rating: 4.4,
    stock: 70,
    },
  {
    title: 'Adjustable Dumbbell Set',
    description: 'Pair of adjustable dumbbells, 2.5kg to 10kg per dumbbell.',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=500',
    category: 'Sports',
    rating: 4.6,
    stock: 35,
  },
  {
    title: 'Vitamin C Face Serum',
    description: 'Brightening face serum with hyaluronic acid for glowing skin.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500',
    category: 'Beauty',
    rating: 4.3,
    stock: 90,
  },
  {
    title: 'Remote Control Car Toy',
    description: 'High-speed RC car with rechargeable battery, suitable for ages 6+.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=500',
    category: 'Toys',
    rating: 4.0,
    stock: 45,
  },
];

const seedData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log('Sample products seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
