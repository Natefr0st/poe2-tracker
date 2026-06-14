import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { CurrencyRate } from './entities/currency-rate.entity';
import { CurrencyService } from './currency.service';
import { CurrencyController } from './currency.controller';
import { CurrencyScheduler } from './currency.scheduler';
import { PoeNinjaService } from './poe-ninja.service';
import { LeagueModule } from '../league/league.module';

@Module({
  imports: [TypeOrmModule.forFeature([CurrencyRate]), HttpModule, LeagueModule],
  providers: [CurrencyService, PoeNinjaService, CurrencyScheduler],
  controllers: [CurrencyController],
})
export class CurrencyModule {}
