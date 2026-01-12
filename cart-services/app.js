const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { DataTypes } = require('sequelize');
const { sequelize, connectWithRetry } = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// MODEL
const Cart = sequelize.define('Cart', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

// SYNC DB
(async () => {
  await connectWithRetry();
  await sequelize.sync({ alter: true });
  console.log('Cart tables ready');
})();

// ========== ROUTES ==========

// Add to cart
app.post('/cart', async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    if (!user_id || !product_id)
      return res.status(400).json({ message: 'user_id & product_id required' });

    // Ambil data product dari PRODUCT SERVICE
    const productRes = await axios.get(
      `http://product-service:3000/products/${product_id}`
    );

    const price = productRes.data.data.price;

    const cart = await Cart.create({
      user_id,
      product_id,
      quantity: quantity || 1,
      price
    });

    res.json({ message: 'Added to cart', data: cart });
  } catch (err) {
    res.status(500).json({ message: 'Failed add to cart', error: err.message });
  }
});

// Get cart by user
app.get('/cart/:user_id', async (req, res) => {
  const data = await Cart.findAll({
    where: { user_id: req.params.user_id }
  });
  res.json({ message: 'Cart retrieved', data });
});

// Update quantity
app.put('/cart/:id', async (req, res) => {
  const cart = await Cart.findByPk(req.params.id);
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  await cart.update({ quantity: req.body.quantity });
  res.json({ message: 'Cart updated', data: cart });
});

// Delete cart item
app.delete('/cart/:id', async (req, res) => {
  const cart = await Cart.findByPk(req.params.id);
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  await cart.destroy();
  res.json({ message: 'Cart deleted' });
});

// PORT
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Cart service running on port ${PORT}`)
);
