const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// User has many Stores (as owner)
Store.belongsTo(User, { as: 'owner', foreignKey: 'owner_id' });
User.hasMany(Store, { as: 'ownedStores', foreignKey: 'owner_id' });

// Ratings relations
Rating.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Rating, { foreignKey: 'user_id' });

Rating.belongsTo(Store, { foreignKey: 'store_id' });
Store.hasMany(Rating, { foreignKey: 'store_id' });

module.exports = { User, Store, Rating };


