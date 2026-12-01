import { Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculateFine(
    @Query('days') days: string,
    @Query('type') type: string,
  ) {
    return this.fineService.calculateFine(
      Number(days),
      type,
    );
  }
}