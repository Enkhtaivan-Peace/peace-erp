import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiKey } from '../entities/api-key.entity';
import { randomBytes } from 'crypto';

@Injectable()
export class ApiKeyService {
  constructor(
    @InjectRepository(ApiKey)
    private repo: Repository<ApiKey>,
  ) {}

  async create(name: string) {
    const key = randomBytes(32).toString('hex');

    return this.repo.save({
      name,
      key,
      isActive: true,
    });
  }

  async validate(key: string) {
    return this.repo.findOne({
      where: { key, isActive: true },
    });
  }

  async revoke(id: string) {
    return this.repo.update(id, { isActive: false });
  }
}
