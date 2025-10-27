'use strict';

const Sequelize = require('sequelize');
const sequelize = require('../config/postgres'); // ✅ Use your existing connection

// Import generated models
const User = require('./users')(sequelize, Sequelize.DataTypes);
const Order = require('./orders')(sequelize, Sequelize.DataTypes);
const OrderItem = require('./order_items')(sequelize, Sequelize.DataTypes);

// Define associations
Order.belongsTo(User, { foreignKey: 'user_id' });
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

// Create db object for exporting
const db = {
  sequelize,
  Sequelize,
  User,
  Order,
  OrderItem,
};

module.exports = db;
