import { Injectable } from '@nestjs/common';
import { GeminiService } from './external/gemini.service';
import { MlApiService } from './external/ml-api.service';
import { BlockchainService } from '../blockchain/blockchain.service';

@Injectable()
export class AnalysisService {
  constructor(
    private readonly geminiService: GeminiService,
    private readonly mlApiService: MlApiService,
    private readonly blockchainService: BlockchainService,
  ) {}

  async orchestrateAnalysis(
    userData: any,
    applicationId: string,
  ): Promise<any> {
    console.log(`Orchestrating analysis for applicationId: ${applicationId}`);

    // Step 1: Extract features from unstructured text using Gemini
    const extractedFeatures = await this.geminiService.extractFeatures(
      userData.financialStatement,
    );
    console.log('Features extracted by Gemini:', extractedFeatures);

    // Step 2: Call internal ML service for predictive scoring
    const scoringPayload = { ...userData, ...extractedFeatures };
    const mlPrediction = await this.mlApiService.getPredictions(scoringPayload);
    console.log('Predictions from ML Service:', mlPrediction);

    // Step 3: Log the critical decision (the credit score) to the blockchain
    await this.blockchainService.logCreditScore(
      applicationId,
      userData.aadhaar, // Using Aadhaar as a unique ID
      mlPrediction.creditScore,
      'Scored by AI-Agent v1.0',
    );
    console.log('Credit score logged to blockchain.');

    // Step 4: Generate loan options based on the score
    const loanOptions = await this.geminiService.generateLoanOptions(
      userData,
      mlPrediction.creditScore,
    );
    console.log('Generated loan options:', loanOptions);

    return {
      creditScore: mlPrediction.creditScore,
      fraudRisk: mlPrediction.fraudRisk,
      loanOptions,
    };
  }
}
