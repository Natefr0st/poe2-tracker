import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PoeNinjaService } from './poe-ninja.service';
import { CurrencyService } from './currency.service';
import { LeagueService } from '../league/league.service';

@Injectable()
export class CurrencyScheduler {
  private readonly logger = new Logger(CurrencyScheduler.name);

  constructor(
    private readonly poeNinja: PoeNinjaService,
    private readonly currency: CurrencyService,
    private readonly league: LeagueService,
  ) {}

  @Cron('0 */5 * * * *')
  async fetchAndStore() {
    this.logger.log('Fetching currency rates from poe.ninja...');
    try {
      const leagueName = await this.league.getCurrentLeague();
      const rates = await this.poeNinja.fetchRates(leagueName);

      await this.currency.bulkInsert(
        rates.map((r) => ({ ...r, league: leagueName })),
      );

      this.logger.log(`Stored ${rates.length} rates for league ${leagueName}`);
    } catch (err) {
      this.logger.error('Failed to fetch/store currency rates', err);
    }
  }
}
