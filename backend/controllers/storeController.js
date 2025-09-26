const Store = require('../models/Store');
const Rating = require('../models/Rating');
const User = require('../models/User');
const { Op } = require('sequelize');

exports.addStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;
    const store = await Store.create({ name, email, address, owner_id });
    res.status(201).json(store);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStores = async (req, res) => {
  try {
    const { name, address, owner_id } = req.query;
    let where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };
    if (owner_id) where.owner_id = owner_id;

    const stores = await Store.findAll({
      where,
      include: [
        {
          model: Rating,
          include: [User],
        },
      ],
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
