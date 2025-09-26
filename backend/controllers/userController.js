const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

exports.getUsers = async (req, res) => {
  try {
    const { name, email, role } = req.query;
    let where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (role) where.role = role;

    const users = await User.findAll({ where });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, address, role });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
