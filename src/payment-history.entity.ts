import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('payment_history')
export class PaymentHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ length: 16 })
  action: string;

  @Column({ type: 'integer' })
  amount: number;

  @Column({ type: 'timestamptz', default: () => 'NOW()' })
  ts: Date;
}
