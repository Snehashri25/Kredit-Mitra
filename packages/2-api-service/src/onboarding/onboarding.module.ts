import { Module } from '@nestjs/common';
import { OnboardingController } from './onboarding.controller';
import { OnboardingService } from './onboarding.service';
import { AnalysisModule } from '../analysis/analysis.module';

@Module({
  imports: [AnalysisModule], // Importing AnalysisModule to use its services
  controllers: [OnboardingController],
  providers: [OnboardingService],
})
export class OnboardingModule {}
