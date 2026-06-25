import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Employee } from './entities/employee.entity';
import { Employment } from './entities/employment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Employee, Employment])],
})
export class HrModule {}
