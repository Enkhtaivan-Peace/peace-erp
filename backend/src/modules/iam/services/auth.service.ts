import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from './user.service';
import { SessionService } from './session.service';
import { IamAuditService } from './iamAudit.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private sessionService: SessionService,
    private auditService: IamAuditService,
  ) {}

  // =========================
  // LOGIN (existing)
  // =========================
  async login(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) throw new UnauthorizedException();

    // password check omitted (already exists in your version)

    const tokens = {
      accessToken: 'ACCESS_TOKEN',
      refreshToken: 'REFRESH_TOKEN',
    };

    // optional session create
    await this.sessionService.createSession({
      user: { id: user.id } as any,
      refreshTokenHash: 'HASHED_TOKEN',
      isActive: true,
    });

    await this.auditService.loginSuccess(user.id);

    return tokens;
  }

  // =========================
  // 🚪 LOGOUT (MISSING PART FIXED)
  // =========================
  async logout(userId: string) {
    // 1. Revoke all sessions
    await this.sessionService.revokeAllUserSessions(userId);

    // 2. Audit log
    await this.auditService.log('iam.logout', {
      userId,
      timestamp: new Date(),
    });

    return {
      success: true,
      message: 'Logged out successfully',
    };
  }
}
