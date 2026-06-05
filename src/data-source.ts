import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { validate } from './config/env';
import { PaymentHistory } from './payment-history.entity';
import { User } from './user.entity';

config();

const env = validate(process.env);

export default new DataSource({
  type: 'postgres',
  url: env.DATABASE_URL,
  entities: [User, PaymentHistory],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
});
