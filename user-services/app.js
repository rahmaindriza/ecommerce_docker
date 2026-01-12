const express = require('express');
const cors = require('cors');
const { DataTypes } = require('sequelize');
const { sequelize, connectWithRetry } = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Model User
const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

// Sync DB
(async () => {
  await connectWithRetry();
  await sequelize.sync({ alter: true });
  console.log('📦 User table ready');
})();

// CREATE USER
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({
      message: 'User created',
      data: user
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET ALL USERS
app.get('/users', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// GET USER BY ID
app.get('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// UPDATE USER
app.put('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  await user.update(req.body);
  res.json({
    message: 'User updated',
    data: user
  });
});

// DELETE USER
app.delete('/users/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  await user.destroy();
  res.json({ message: 'User deleted' });
});

// Server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 User service running on port ${PORT}`);
});
