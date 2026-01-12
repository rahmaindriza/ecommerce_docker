const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'cart_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || 'password',
  {
    host: process.env.DB_HOST || 'cart-db',
    dialect: 'mysql',
    retry: {
      max: 5
    }
  }
);

const connectWithRetry = async () => {
  let retries = 5;
  while (retries) {
    try {
      await sequelize.authenticate();
      console.log('Cart DB connected');
      break;
    } catch (err) {
      retries--;
      console.log('Retrying DB connection...');
      await new Promise(res => setTimeout(res, 5000));
    }
  }
};

module.exports = { sequelize, connectWithRetry };
