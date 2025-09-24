import { Module } from '@nestjs/common';
import { CoachController } from './coach.controller';
import { CoachService } from './coach.service';
import { AnalysisModule } from '../analysis/analysis.module';

@Module({
  imports: [AnalysisModule], // For Vector DB access
  controllers: [CoachController],
  providers: [CoachService],
})
export class CoachModule {}
