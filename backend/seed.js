const dotenv = require('dotenv');
const { sequelize, connectDB } = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'High quality sound with noise cancellation.',
    price: 89.99,
    countInStock: 12,
    image: '/images/headphones.jpg',
    category: 'Electronics',
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable and lightweight sneakers.',
    price: 59.99,
    countInStock: 20,
    image: '/images/shoes.jpg',
    category: 'Apparel',
  },
  {
    name: 'Smart Watch',
    description: 'Track your health and stay connected.',
    price: 149.99,
    countInStock: 8,
    image: '/images/watch.jpg',
    category: 'Wearables',
  },
];

const importData = async () => {
  try {
    await sequelize.sync({ force: true });

    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
    });

    await Product.bulkCreate(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
