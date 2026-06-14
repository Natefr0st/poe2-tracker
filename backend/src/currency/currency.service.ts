import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CurrencyRate } from './entities/currency-rate.entity';

@Injectable()
export class CurrencyService {
  constructor(
    @InjectRepository(CurrencyRate)
    private readonly repo: Repository<CurrencyRate>,
  ) {}

  async bulkInsert(rates: Partial<CurrencyRate>[]): Promise<void> {
    await this.repo.insert(rates);
  }

  async getLatestRates(league: string): Promise<CurrencyRate[]> {
    return this.repo
      .createQueryBuilder('r')
      .distinctOn(['r.name'])
      .where('r.league = :league', { league })
      .orderBy('r.name')
      .addOrderBy('r.createdAt', 'DESC')
      .getMany();
  }

  async getHistory(name: string, league: string, limit = 100): Promise<CurrencyRate[]> {
    return this.repo.find({
      where: { name, league },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
