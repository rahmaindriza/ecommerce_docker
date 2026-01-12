const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false
  }
);

const connectWithRetry = async () => {
  let connected = false;
  while (!connected) {
    try {
      await sequelize.authenticate();
      console.log('✅ Connected to PostgreSQL');
      connected = true;
    } catch (error) {
      console.log('⏳ PostgreSQL not ready, retrying...');
      await new Promise(res => setTimeout(res, 3000));
    }
  }
};

module.exports = { sequelize, connectWithRetry };
