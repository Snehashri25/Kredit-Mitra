import { Module } from '@nestjs/common';
import { OnboardingModule } from './onboarding/onboarding.module';
import { AnalysisModule } from './analysis/analysis.module';
import { CoachModule } from './coach/coach.module';
import { BlockchainModule } from './blockchain/blockchain.module';
import { DatabaseModule } from './database/database.module';
import { UssdModule } from './ussd/ussd.module';

@Module({
  imports: [
    OnboardingModule,
    AnalysisModule,
    CoachModule,
    BlockchainModule,
    DatabaseModule,
    UssdModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
