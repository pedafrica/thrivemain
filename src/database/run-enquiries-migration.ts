import sequelize from '../config/sequelize.config'
import { up } from './migrations/create-enquiries-table'

const runMigration = async () => {
  try {
    await sequelize.authenticate()
    await up()
    console.log('Enquiries migration completed.')
  } catch (error) {
    console.error('Enquiries migration failed:', error)
    process.exitCode = 1
  } finally {
    await sequelize.close()
  }
}

runMigration()
