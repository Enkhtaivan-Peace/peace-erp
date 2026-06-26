import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from '../entities/session.entity';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private sessionRepo: Repository<Session>,
  ) {}

  async createSession(data: Partial<Session>) {
    return this.sessionRepo.save(data);
  }

  async revokeSession(sessionId: string) {
    return this.sessionRepo.update(sessionId, {
      isActive: false,
    });
  }

  async revokeAllUserSessions(userId: string) {
    return this.sessionRepo.update(
      { user: { id: userId } as any },
      { isActive: false },
    );
  }

  async findActiveSessions(userId: string) {
    return this.sessionRepo.find({
      where: {
        user: { id: userId } as any,
        isActive: true,
      },
    });
  }
}
