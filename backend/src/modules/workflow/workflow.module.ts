import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { WorkflowInstance } from './entities/workflow-instance.entity';
import { WorkflowTask } from './entities/workflow-task.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WorkflowInstance, WorkflowTask])],
})
export class WorkflowModule {}
