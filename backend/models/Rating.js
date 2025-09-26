// CREATE TABLE ratings (
//   id SERIAL PRIMARY KEY,
//   user_id INT REFERENCES users(id),
//   store_id INT REFERENCES stores(id),
//   rating INT CHECK (rating BETWEEN 1 AND 5),
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   UNIQUE(user_id, store_id)
// );
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Rating = sequelize.define('Rating', {
  rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } }
}, { timestamps: true });

module.exports = Rating;

