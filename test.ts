// test.ts
import 'dotenv/config';
import { ConfigService } from '@nestjs/config';
import { databaseProviders } from './src/database/database.providers';

async function testDatabase() {
  const configService = new ConfigService();

  // lấy provider đầu tiên trong mảng databaseProviders
  const sequelizeProvider = databaseProviders[0];

  // gọi useFactory và truyền configService
  const sequelize = await sequelizeProvider.useFactory(configService);

  try {
    await sequelize.authenticate();
    console.log('✅ Database connection successful!');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  } finally {
    await sequelize.close();
  }
}

testDatabase();
