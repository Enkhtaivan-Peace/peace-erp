import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Organization } from './organization/organization.entity';
import { OrgUnit } from './org-unit/org-unit.entity';
import { OrgUnitType } from './org-unit-type/org-unit-type.entity';
import { Position } from './position/position.entity';
import { JobGrade } from './job-grade/job-grade.entity';

import { OrganizationController } from './organization/organization.controller';
import { OrgUnitController } from './org-unit/org-unit.controller';
import { OrgUnitTypeController } from './org-unit-type/org-unit-type.controller';
import { PositionController } from './position/position.controller';
import { JobGradeController } from './job-grade/job-grade.controller';

import { OrganizationService } from './organization/organization.service';
import { OrgUnitService } from './org-unit/org-unit.service';
import { OrgUnitTypeService } from './org-unit-type/org-unit-type.service';
import { PositionService } from './position/position.service';
import { JobGradeService } from './job-grade/job-grade.service';

import { OrganizationRepository } from './organization/organization.repository';
import { OrgUnitRepository } from './org-unit/org-unit.repository';
import { OrgUnitTypeRepository } from './org-unit-type/org-unit-type.repository';
import { PositionRepository } from './position/position.repository';
import { JobGradeRepository } from './job-grade/job-grade.repository';
import { OrganizationTypeEntity } from './organization-type/organization-type.entity';
import { OrganizationTypeController } from './organization-type/organization-type.controller';
import { OrganizationTypeService } from './organization-type/organization-type.service';
import { OrganizationTypeRepository } from './organization-type/organization-type.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Organization,
      OrganizationTypeEntity,
      OrgUnit,
      OrgUnitType,
      Position,
      JobGrade,
    ]),
  ],
  controllers: [
    OrganizationController,
    OrganizationTypeController,
    OrgUnitController,
    OrgUnitTypeController,
    PositionController,
    JobGradeController,
  ],
  providers: [
    OrganizationService,
    OrganizationTypeService,
    OrgUnitService,
    OrgUnitTypeService,
    PositionService,
    JobGradeService,

    OrganizationRepository,
    OrganizationTypeRepository,
    OrgUnitRepository,
    OrgUnitTypeRepository,
    PositionRepository,
    JobGradeRepository,
  ],
})
export class OrgModule {}
