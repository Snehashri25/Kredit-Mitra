import { Injectable } from '@nestjs/common';
// In a real app, you'd use a proper HTTP client like Axios or NestJS's HttpModule
import fetch from 'node-fetch';

@Injectable()
export class MlApiService {
  private mlServiceUrl: string;

  constructor() {
    this.mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
    console.log(`ML API Service URL set to: ${this.mlServiceUrl}`);
  }

  async getPredictions(payload: any): Promise<{ creditScore: number; fraudRisk: string }> {
    console.log('Calling internal ML API Service for predictions...');
    try {
        // Mocking the call since the service isn't actually running in this context
        // const response = await fetch(`${this.mlServiceUrl}/predict/score`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(payload),
        // });
        // if (!response.ok) {
        //     throw new Error(`ML Service returned status ${response.status}`);
        // }
        // return await response.json();
        
        // Mock response
        await new Promise(resolve => setTimeout(resolve, 300));
        return {
            creditScore: 720,
            fraudRisk: 'Low'
        };

    } catch (error) {
      console.error('Error calling ML Service:', error);
      // Fallback response
      return {
        creditScore: 500,
        fraudRisk: 'Medium',
      };
    }
  }
}
