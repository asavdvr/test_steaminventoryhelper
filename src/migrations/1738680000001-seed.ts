import { MigrationInterface, QueryRunner } from 'typeorm';

export class Seed1738680000001 implements MigrationInterface {
  async up(q: QueryRunner) {
    await q.query(`INSERT INTO users (id, balance) VALUES (1, 1000)`);
    await q.query(`
      INSERT INTO payment_history (user_id, action, amount, ts)
      VALUES (1, 'credit', 1000, NOW())
    `);
  }

  async down(q: QueryRunner) {
    await q.query(`DELETE FROM payment_history WHERE user_id = 1`);
    await q.query(`DELETE FROM users WHERE id = 1`);
  }
}
