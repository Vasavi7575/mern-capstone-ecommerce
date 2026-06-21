import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post('/seed', async (req, res) => {
  await Product.deleteMany({});
  const products = await Product.insertMany([
    { name: 'Laptop', price: 55000, description: 'Powerful laptop' },
    { name: 'Headphones', price: 2500, description: 'Wireless headphones' },
    { name: 'Smartphone', price: 22000, description: 'Latest smartphone' }
  ]);
  res.json(products);
});

export default router;
