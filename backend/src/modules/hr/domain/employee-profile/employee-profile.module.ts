import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmployeeProfileEntity } from './entities/employee-profile.entity';
import { EmployeeProfileService } from '../employee-contract/services/employee-profile.service';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeProfileEntity])],
  providers: [EmployeeProfileService],
  exports: [EmployeeProfileService],
})
export class EmployeeProfileModule {}
