const { Sequelize } = require('sequelize');
require('dotenv').config();

// Default to SQLite unless explicitly configured for Postgres with required vars
const requestedDialect = (process.env.DB_DIALECT || '').toLowerCase();
const postgresRequested = requestedDialect === 'postgres' || requestedDialect === 'postgresql';
const postgresCredsPresent = Boolean(process.env.DB_NAME && process.env.DB_USER && (process.env.DB_HOST || 'localhost'));

let sequelize;
if (postgresRequested && postgresCredsPresent) {
  sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false,
  });
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.SQLITE_PATH || 'database.sqlite',
    logging: false,
  });
}

sequelize
  .authenticate()
  .then(() => console.log(`Database connected using ${sequelize.getDialect()}`))
  .catch((err) => console.error('Unable to connect:', err));

module.exports = sequelize;
