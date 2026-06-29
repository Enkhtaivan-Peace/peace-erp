import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShiftEntity } from './shift/shift.entity';
import { ShiftController } from './shift/shift.controller';
import { ShiftService } from './shift/shift.service';
import { ShiftRepository } from './shift/shift.repository';
import { ShiftQueryRepository } from './shift/shift-query.repository';

@Module({
  imports: [TypeOrmModule.forFeature([ShiftEntity])],
  controllers: [ShiftController],
  providers: [ShiftService, ShiftRepository, ShiftQueryRepository],
})
export class AttendanceModule {}
