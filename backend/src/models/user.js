const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    username: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING },
    company: { type: DataTypes.JSON }, // { name: '' }
    address: { type: DataTypes.JSON }  // { city, zipcode, geo: { lat, lng } }
  }, {
    tableName: 'users',
    timestamps: true
  });

  return User;
};
