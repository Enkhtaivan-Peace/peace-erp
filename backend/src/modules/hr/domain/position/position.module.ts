import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PositionEntity } from './entities/position.entity';
import { PositionRepository } from './repositories/position.repository';
import { PositionQueryRepository } from './repositories/position-query.repository';
import { PositionService } from './services/position.service';

@Module({
  imports: [TypeOrmModule.forFeature([PositionEntity])],
  providers: [PositionRepository, PositionQueryRepository, PositionService],
  exports: [PositionService],
})
export class PositionModule {}
