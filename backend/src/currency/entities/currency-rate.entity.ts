import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('currency_rates')
@Index(['name', 'league', 'createdAt'])
export class CurrencyRate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  icon: string;

  @Column('float')
  chaosEquivalent: number;

  @Column('float')
  divineEquivalent: number;

  @Column()
  league: string;

  @CreateDateColumn()
  createdAt: Date;
}
