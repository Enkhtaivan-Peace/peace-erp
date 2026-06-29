import { Controller, Post, Body } from '@nestjs/common';
import { AttendanceProcessorService } from './attendance-processor.service';

@Controller('attendance-record')
export class AttendanceController {
  constructor(private readonly processor: AttendanceProcessorService) {}

  @Post('process')
  process(@Body() dto: any) {
    return this.processor.process(dto.deviceLog, dto.shift);
  }
}
