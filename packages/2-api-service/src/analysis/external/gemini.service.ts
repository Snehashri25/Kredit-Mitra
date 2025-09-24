import { Injectable } from '@nestjs/common';

@Injectable()
export class GeminiService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    if (!this.apiKey) {
      console.warn('GEMINI_API_KEY is not set. GeminiService will not work.');
    }
  }

  async extractFeatures(statement: string): Promise<any> {
    console.log('Calling Gemini API to extract features...');
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      incomeRegularity: 'Consistent',
      financialDiscipline: 'High',
    };
  }

  async generateLoanOptions(userData: any, score: number): Promise<any[]> {
    console.log(`Calling Gemini API to generate loans for score ${score}...`);
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    if (score > 650) {
      return [
        { name: 'Agri-Growth Loan', amount: 50000, tenure: '12 months' },
        { name: 'Business Booster', amount: 75000, tenure: '18 months' },
      ];
    }
    return [{ name: 'Starter Loan', amount: 10000, tenure: '6 months' }];
  }
}
