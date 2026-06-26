import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../entities/user.entity';
import { FilterBuilder } from '../../../common/filters/filter.builder';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // =========================
  // ➕ CREATE USER
  // =========================
  async create(email: string, passwordHash: string) {
    return this.userRepo.save({
      email,
      passwordHash,
      isActive: true,
    });
  }

  // =========================
  // 🔍 FIND BY ID
  // =========================
  async findById(id: string) {
    return this.userRepo.findOne({
      where: {
        id,
        isActive: true,
      },
    });
  }

  // =========================
  // 📄 FIND ALL (PAGINATION + FILTERING)
  // =========================
  async findAll(query: {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
    filters?: any[];
  }) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const qb = this.userRepo.createQueryBuilder('user');

    // =========================
    // 🧹 SOFT DELETE FILTER (DEFAULT)
    // =========================
    qb.where('user.isActive = :isActive', {
      isActive: query.isActive ?? true,
    });

    // =========================
    // 🔍 SEARCH
    // =========================
    if (query.search) {
      qb.andWhere('user.email ILIKE :search', {
        search: `%${query.search}%`,
      });
    }

    // =========================
    // 🧠 ADVANCED FILTER DSL
    // =========================
    if (query.filters?.length) {
      new FilterBuilder(qb).apply(query.filters);
    }

    // =========================
    // 📄 PAGINATION
    // =========================
    qb.skip(skip).take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      meta: {
        total,
        page,
        limit,
        lastPage: Math.ceil(total / limit),
      },
    };
  }

  // =========================
  // 🧹 SOFT DELETE
  // =========================
  async softDelete(id: string) {
    return this.userRepo.update(id, {
      isActive: false,
    });
  }

  // =========================
  // ♻ RESTORE
  // =========================
  async restore(id: string) {
    return this.userRepo.update(id, {
      isActive: true,
    });
  }
}
