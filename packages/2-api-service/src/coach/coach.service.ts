import { Injectable } from '@nestjs/common';
import { GeminiService } from '../analysis/external/gemini.service';
import { VectorDbService } from '../analysis/external/vector-db.service';

@Injectable()
export class CoachService {
  constructor(
    private readonly geminiService: GeminiService,
    private readonly vectorDbService: VectorDbService,
  ) {}

  async getRagResponse(sessionId: string, message: string): Promise<any> {
    console.log(`Processing message for session ${sessionId}: "${message}"`);

    // 1. Create an embedding for the user's message (mocked)
    const queryEmbedding = [0.1, 0.5, 0.2]; 

    // 2. Retrieve relevant documents from the vector DB
    const relevantDocs = await this.vectorDbService.findSimilarDocuments(queryEmbedding);

    // 3. Augment the prompt with the retrieved context
    const context = relevantDocs.map(doc => doc.pageContent).join('\n\n');
    const augmentedPrompt = `Context: ${context}\n\nQuestion: ${message}\n\nAnswer:`;

    // 4. Call Gemini with the augmented prompt to get a grounded response
    // Re-using the GeminiService for simplicity
    const response = await this.geminiService.extractFeatures(augmentedPrompt); // Mocking call

    return {
      reply: `Based on our knowledge base, here is some information: ${response.incomeRegularity}`,
      sources: relevantDocs.map(doc => doc.metadata.source),
    };
  }
}
