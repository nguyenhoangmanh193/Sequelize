import { Sequelize } from 'sequelize-typescript';
import { ConfigService } from '@nestjs/config';import { User } from 'src/module/user/entities/user.entity';


export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const uri = configService.get<string>('database.uri');
      if (!uri) {
        throw new Error('❌ DATABASE_URL không tồn tại trong .env');
      }

      const sequelize = new Sequelize(uri, {
        dialect: 'postgres',
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized: false, // Neon.tech cần
          },
        },
        logging: false,
      });

      sequelize.addModels([User]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
