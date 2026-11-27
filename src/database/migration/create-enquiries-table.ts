import { DataTypes } from 'sequelize'
import sequelize from '../../config/sequelize.config'

export const up = async () => {
  const queryInterface = sequelize.getQueryInterface()

  // Prevent creating the table twice.
  const tableExists = await queryInterface.tableExists('enquiries')

  if (tableExists) {
    console.log('Enquiries table already exists. Skipping creation.')
    return
  }

  await queryInterface.createTable('enquiries', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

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

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  })

  console.log('Enquiries table created successfully.')
}
