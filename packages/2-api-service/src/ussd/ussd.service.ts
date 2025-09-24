import { Injectable } from '@nestjs/common';

// In-memory cache for storing session state. In production, use Redis or a database.
const sessionCache = new Map<string, any>();

@Injectable()
export class UssdService {
  processRequest(sessionId: string, phoneNumber: string, text: string): string {
    let session = sessionCache.get(sessionId);

    if (!session) {
      session = { step: 'welcome', data: { phoneNumber } };
      sessionCache.set(sessionId, session);
    }

    const userInput = text.split('*').pop() || '';

    switch (session.step) {
      case 'welcome':
        session.step = 'getName';
        return 'CON Welcome to the Financial Inclusion Agent.\nPlease enter your full name:';
      
      case 'getName':
        session.data.name = userInput;
        session.step = 'getAadhaar';
        return `CON Hi ${session.data.name}.\nPlease enter your 12-digit Aadhaar number:`;

      case 'getAadhaar':
        if (userInput.length !== 12 || !/^\d+$/.test(userInput)) {
          return 'CON Invalid Aadhaar. Please enter your 12-digit Aadhaar number:';
        }
        session.data.aadhaar = userInput;
        session.step = 'final';
        // Here, you would trigger the full analysis pipeline
        return `END Thank you, ${session.data.name}. Your application is being processed. We will contact you shortly.`;

      default:
        sessionCache.delete(sessionId);
        return 'END Invalid input. Please try again.';
    }
  }
}
