import { Module } from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { GeminiService } from './external/gemini.service';
import { VisionApiService } from './external/vision-api.service';
import { MlApiService } from './external/ml-api.service';
import { VectorDbService } from './external/vector-db.service';
import { BlockchainModule } from '../blockchain/blockchain.module';

@Module({
  imports: [BlockchainModule],
  providers: [
    AnalysisService,
    GeminiService,
    VisionApiService,
    MlApiService,
    VectorDbService,
  ],
  exports: [AnalysisService], // Export so other modules like Onboarding can use it
})
export class AnalysisModule {}
