import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class LeagueService {
  private readonly logger = new Logger(LeagueService.name);
  private cachedLeague: string | null = null;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {}

  async getCurrentLeague(): Promise<string> {
    if (this.cachedLeague) return this.cachedLeague;

    try {
      const base = this.config.get<string>('POE_NINJA_BASE');
      const { data } = await firstValueFrom(
        this.http.get<{ id: string; realm: string }[]>(`${base}/leagues`),
      );

      const league = data.find(
        (l) =>
          l.realm === 'pc' &&
          !l.id.includes('SSF') &&
          !l.id.includes('Solo') &&
          l.id !== 'Standard' &&
          l.id !== 'Hardcore',
      );

      this.cachedLeague = league?.id ?? 'Standard';
      this.logger.log(`Current league: ${this.cachedLeague}`);
    } catch (err) {
      this.logger.error('Failed to fetch leagues, falling back to Standard', err);
      this.cachedLeague = 'Standard';
    }

    return this.cachedLeague;
  }

  invalidateCache() {
    this.cachedLeague = null;
  }
}
