import nails from "nails-boilerplate";
import { DataTypes } from 'sequelize';
const Model = nails.Model;

/**
 * User Schema
 * Stores user account information and authentication details
 */
const userSchema = {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    // unique: true,
    validate: {
      isEmail: true,
    },
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  googleId: {
    type: DataTypes.STRING,
    // unique: true,
    allowNull: true,
  },
  profileImage: {
    type: DataTypes.STRING,
    allowNull: true,
  },
};

export default class User extends new Model("User", userSchema) {};

/** If using a mongoose connector */
// const mongooseUserSchema = {
//   name: String,
//   verified: Boolean,
//   email: String
// };
// export default class User extends new Model("User", {schema: mongooseUserSchema}) {};
