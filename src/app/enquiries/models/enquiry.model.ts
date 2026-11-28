import { DataTypes } from 'sequelize';
import sequelize from '../../../config/sequelize.config';

const Enquiry = sequelize.define(
  'enquiry',
  {
    reference: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true,
    },

    type: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    fullName: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING(40),
      allowNull: false,
    },

    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    state: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    organisationName: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },

    details: {
      type: DataTypes.JSON,
      allowNull: false,
    },

    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'new',
    },
  },
  {
    tableName: 'enquiries',
    timestamps: true,
  }
);

export default Enquiry;
