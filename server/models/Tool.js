import nails from "nails-boilerplate";
import { DataTypes } from 'sequelize';
const Model = nails.Model;

import User from './User.js';

/**
 * Tool Schema
 * Stores tool listings that users can rent
 */
const ToolSchema = {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM(
      'hand-tools',
      'power-tools',
      'plumbing',
      'electrical',
      'roofing',
      'painting'
    ),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  pricePerDay: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0,
    },
  },
  locationLat: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: false,
  },
  locationLng: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  available: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
};

export default class Tool extends new Model("Tool", ToolSchema) {};

Tool.belongsTo(User);
User.hasMany(Tool);

await User.sync({alter: {drop: false}});
await Tool.sync({alter: {drop: false}});

/** If using a mongoose connector */
// const mongooseUserSchema = {
//   name: String,
//   verified: Boolean,
//   email: String
// };
// export default class User extends new Model("User", {schema: mongooseUserSchema}) {};
