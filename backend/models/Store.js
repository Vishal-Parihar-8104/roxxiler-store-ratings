// CREATE TABLE stores (
//   id SERIAL PRIMARY KEY,
//   name VARCHAR(60) NOT NULL,
//   email VARCHAR(100) NOT NULL,
//   address VARCHAR(400),
//   owner_id INT REFERENCES users(id),
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Store = sequelize.define('Store', {
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false },
  address: { type: DataTypes.STRING(400) },
}, { timestamps: true });

module.exports = Store;

