import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JobOpening } from './entities/job-opening.entity';
import { Candidate } from './entities/candidate.entity';
import { Application } from './entities/application.entity';

@Module({
  imports: [TypeOrmModule.forFeature([JobOpening, Candidate, Application])],
})
export class RecruitmentModule {}
