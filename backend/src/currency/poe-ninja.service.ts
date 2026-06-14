import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

interface PoeNinjaLine {
  currencyTypeName: string;
  chaosEquivalent: number;
  detailsId: string;
  icon?: string;
}

interface PoeNinjaResponse {
  lines: PoeNinjaLine[];
}

export interface ParsedCurrencyRate {
  name: string;
  icon: string;
  chaosEquivalent: number;
  divineEquivalent: number;
}

@Injectable()
export class PoeNinjaService {
  private readonly logger = new Logger(PoeNinjaService.name);

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {}

  async fetchRates(league: string): Promise<ParsedCurrencyRate[]> {
    const base = this.config.get<string>('POE_NINJA_BASE');
    const url = `${base}/currencyoverview?league=${encodeURIComponent(league)}&type=Currency`;

    const { data } = await firstValueFrom(
      this.http.get<PoeNinjaResponse>(url),
    );

    const divineRate = data.lines.find((l) => l.currencyTypeName === 'Divine Orb')?.chaosEquivalent ?? 1;

    return data.lines.map((l) => ({
      name: l.currencyTypeName,
      icon: l.icon ?? '',
      chaosEquivalent: l.chaosEquivalent,
      divineEquivalent: divineRate > 0 ? l.chaosEquivalent / divineRate : 0,
    }));
  }
}
