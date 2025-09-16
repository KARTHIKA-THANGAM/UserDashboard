const { Sequelize } = require('sequelize');
const UserModel = require('./user');

const DATABASE_URL = process.env.DATABASE_URL || 'sqlite:./database.sqlite';

const sequelize = new Sequelize(DATABASE_URL, {
  logging: false,
});

const User = UserModel(sequelize);

module.exports = { sequelize, User };
