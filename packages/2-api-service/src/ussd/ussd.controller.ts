import { Controller, Post, Body, Res } from '@nestjs/common';
import { Response } from 'express';
import { UssdService } from './ussd.service';

// This DTO (Data Transfer Object) represents a typical payload from a USSD gateway
class UssdDto {
  sessionId: string;
  phoneNumber: string;
  serviceCode: string;
  text: string; // The user's input
}

@Controller('ussd')
export class UssdController {
  constructor(private readonly ussdService: UssdService) {}

  @Post('callback')
  handleUssdCallback(@Body() ussdDto: UssdDto, @Res() res: Response) {
    console.log('USSD callback received:', ussdDto);
    
    const responseText = this.ussdService.processRequest(
      ussdDto.sessionId,
      ussdDto.phoneNumber,
      ussdDto.text,
    );

    // USSD gateways expect a specific response format.
    // 'CON' means the session continues and expects another input.
    // 'END' means the session is terminated.
    const isEnd = responseText.startsWith('END');
    
    res.setHeader('Content-Type', 'text/plain');
    res.send(responseText);
  }
}
