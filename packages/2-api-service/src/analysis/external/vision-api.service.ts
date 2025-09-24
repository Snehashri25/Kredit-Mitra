import { Injectable } from '@nestjs/common';

@Injectable()
export class VisionApiService {
  constructor() {
    console.log('VisionApiService initialized');
  }

  async performOcr(imageBase64: string): Promise<string> {
    console.log('Calling Google Vision API for OCR...');
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 800));
    return 'Extracted text from image: Sales - Rs. 5000, Purchase - Rs. 2000';
  }
}
