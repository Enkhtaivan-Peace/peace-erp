import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtService {
  private accessSecret = process.env.JWT_ACCESS_SECRET;
  private refreshSecret = process.env.JWT_REFRESH_SECRET;

  generateAccessToken(payload: any) {
    return jwt.sign(payload, this.accessSecret!, { expiresIn: '15m' });
  }

  generateRefreshToken(payload: any) {
    return jwt.sign(payload, this.refreshSecret!, { expiresIn: '7d' });
  }

  verifyAccess(token: string) {
    return jwt.verify(token, this.accessSecret!);
  }

  verifyRefresh(token: string) {
    return jwt.verify(token, this.refreshSecret!);
  }
}
