import { Controller, Get, Param, Query } from '@nestjs/common';
import { CurrencyService } from './currency.service';
import { LeagueService } from '../league/league.service';

@Controller('currency')
export class CurrencyController {
  constructor(
    private readonly currency: CurrencyService,
    private readonly league: LeagueService,
  ) {}

  @Get('league')
  async getLeague() {
    const name = await this.league.getCurrentLeague();
    return { league: name };
  }

  @Get('rates')
  async getRates() {
    const league = await this.league.getCurrentLeague();
    return this.currency.getLatestRates(league);
  }

  @Get('rates/:name/history')
  async getHistory(
    @Param('name') name: string,
    @Query('limit') limit?: string,
  ) {
    const league = await this.league.getCurrentLeague();
    return this.currency.getHistory(
      decodeURIComponent(name),
      league,
      limit ? parseInt(limit, 10) : 100,
    );
  }
}
