import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PayrollSlip } from './entities/payroll-slip.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PayrollSlip])],
})
export class PayrollModule {}
