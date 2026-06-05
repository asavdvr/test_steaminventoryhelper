import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { PaymentHistory } from './payment-history.entity';
import { User } from './user.entity';

@Injectable()
export class PaymentsService {
  constructor(private dataSource: DataSource) {}

  async debit(userId: number, amount: number) {
    return this.dataSource.transaction('REPEATABLE READ', async (manager) => {
      const user = await manager.findOne(User, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!user) throw new NotFoundException('user not found');

      const current = await this.calcBalance(userId, manager);
      if (current < amount) throw new BadRequestException('not enough balance');

      await manager.save(PaymentHistory, { userId, action: 'debit', amount });

      const balance = await this.calcBalance(userId, manager);
      await manager.update(User, { id: userId }, { balance });
      return { userId, balance };
    });
  }

  private async calcBalance(userId: number, manager: EntityManager) {
    const row = await manager
      .createQueryBuilder(PaymentHistory, 'h')
      .select("COALESCE(SUM(CASE WHEN h.action = 'credit' THEN h.amount ELSE -h.amount END), 0)", 'balance')
      .where('h.userId = :userId', { userId })
      .getRawOne();

    return Number(row.balance);
  }
}
