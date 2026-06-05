import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { PaymentHistory } from './payment-history.entity';
import { User } from './user.entity';

config();

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [User, PaymentHistory],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
});
