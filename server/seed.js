const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
    {
        name: 'Essential Oversized T-Shirt',
        description: 'A premium heavy-weight cotton t-shirt with a relaxed fit.',
        price: 1499,
        category: 'T-Shirts',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
    },
    {
        name: 'Premium Cotton Hoodie',
        description: 'Ultra-soft hoodie perfect for all seasons.',
        price: 2999,
        category: 'Hoodies',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500'
    },
    {
        name: 'Slim Fit Chinos',
        description: 'Versatile chinos that work for casual and formal settings.',
        price: 1999,
        category: 'Pants',
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500'
    },
    {
        name: 'Classic Denim Jacket',
        description: 'Timeless denim jacket with a modern cut.',
        price: 3499,
        category: 'Jackets',
        image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500'
    },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        await Product.deleteMany({});
        await User.deleteMany({}); // Clear old users
        console.log('Old data removed');

        await Product.insertMany(products);

        // Create Admin User
        await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin',
            isAdmin: true
        });

        console.log('Data Imported! Admin: admin@example.com / admin');

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedDB();
