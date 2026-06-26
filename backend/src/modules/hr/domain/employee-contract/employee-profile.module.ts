import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmploymentContractEntity } from './entities/employment-contract.entity';
import { EmploymentContractRepository } from './repository/employment-contract.repository';

@Module({
  imports: [TypeOrmModule.forFeature([EmploymentContractEntity])],
  providers: [EmploymentContractRepository],
  exports: [EmploymentContractRepository],
})
export class ContractModule {}
