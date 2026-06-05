import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1738680000000 implements MigrationInterface {
  async up(q: QueryRunner) {
    await q.query(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        balance INTEGER NOT NULL
      )
    `);
    await q.query(`
      CREATE TABLE payment_history (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        action VARCHAR(16) NOT NULL,
        amount INTEGER NOT NULL,
        ts TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
  }

  async down(q: QueryRunner) {
    await q.query('DROP TABLE payment_history');
    await q.query('DROP TABLE users');
  }
}
