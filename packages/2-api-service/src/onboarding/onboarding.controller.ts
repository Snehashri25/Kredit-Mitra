import { Controller, Post, Body } from '@nestjs/common';
import { OnboardingService } from './onboarding.service';

@Controller('application')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post('submit')
  async submitApplication(@Body() userData: any) {
    // In a real app, userData would be a validated DTO (Data Transfer Object)
    console.log('Received application submission:', userData.name);
    return this.onboardingService.processApplication(userData);
  }
}
