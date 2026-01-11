import nails from "nails-boilerplate";
import { DataTypes } from 'sequelize';
const Model = nails.Model;

import Tool from "./Tool.js";
import User from "./User.js";

/**
 * Rental Schema
 * Stores rental transactions between renters and tool owners
 */
const RentalSchema = {
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  endDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  totalCost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0,
    },
  },
  status: {
    type: DataTypes.ENUM(
      'pending',
      'confirmed',
      'active',
      'completed',
      'cancelled'
    ),
    allowNull: false,
    defaultValue: 'pending',
  },
};

export default class Rental extends new Model("Rental", RentalSchema) {};

Rental.belongsTo(Tool);
Rental.belongsTo(User, {as: "Renter"});
User.hasMany(Rental);

await Rental.sync({alter: {drop: false}});

/** If using a mongoose connector */
// const mongooseUserSchema = {
//   name: String,
//   verified: Boolean,
//   email: String
// };
// export default class User extends new Model("User", {schema: mongooseUserSchema}) {};
