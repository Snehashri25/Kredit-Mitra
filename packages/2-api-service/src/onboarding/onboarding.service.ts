import { Injectable } from '@nestjs/common';
import { AnalysisService } from '../analysis/analysis.service';

@Injectable()
export class OnboardingService {
  constructor(private readonly analysisService: AnalysisService) {}

  async processApplication(userData: any): Promise<any> {
    // 1. Save initial application to the database (mocked)
    console.log(`Saving application for ${userData.name} to the database...`);
    const applicationId = `app_${Date.now()}`;

    // 2. Trigger the analysis orchestration
    console.log('Handing off to AnalysisService...');
    const analysisResult = await this.analysisService.orchestrateAnalysis(
      userData,
      applicationId,
    );

    // 3. Return the final result to the user
    return {
      message: 'Application submitted and processed successfully.',
      applicationId,
      ...analysisResult,
    };
  }
}
