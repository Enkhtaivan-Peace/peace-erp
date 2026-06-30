import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

/* ================= ENTITIES ================= */
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { UserRole } from './entities/user-role.entity';
import { RolePermission } from './entities/role-permission.entity';
import { UserPermission } from './entities/user-permission.entity';
import { Session } from './entities/session.entity';
import { ApiKey } from './entities/api-key.entity';

/* ================= CONTROLLERS ================= */
import { AuthController } from './controllers/auth.controller';

/* ================= SERVICES ================= */
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { RoleService } from './services/role.service';
import { PermissionService } from './services/permission.service';
import { PermissionResolver } from './resolvers/permission.resolver';
import { TokenService } from './services/token.service';
import { SessionService } from './services/session.service';
import { RefreshTokenService } from './services/refreshToken.service';
import { ApiKeyService } from './services/apiKey.service';
import { MfaService } from './services/mfa.service';
import { PolicyEngineService } from './services/policyEngine.service';
import { IamAuditService } from './services/iamAudit.service';
import { IamEventService } from './services/iamEvent.service';

/* ================= GUARDS ================= */
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { PermissionsGuard } from './guards/permissions.guard';
import { UserController } from './controllers/user.controller';
import { RoleController } from './controllers/role.controller';
import { PermissionController } from './controllers/permission.controller';
import { ApiKeyController } from './controllers/apiKey.controller';
import { MfaController } from './controllers/mfa.controller';
import { JwtModule } from '@nestjs/jwt';

/* ================= MODULE ================= */

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Role,
      Permission,
      UserRole,
      RolePermission,
      UserPermission,
      Session,
      ApiKey,
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1h' },
    }),
  ],

  controllers: [
    AuthController,
    UserController,
    RoleController,
    PermissionController,
    ApiKeyController,
    MfaController,
  ],

  providers: [
    /* ================= AUTH CORE ================= */
    AuthService,
    UserService,
    TokenService,

    /* ================= RBAC ================= */
    RoleService,
    PermissionService,
    PermissionResolver,

    /* ================= SECURITY ================= */
    SessionService,
    RefreshTokenService,
    ApiKeyService,
    MfaService,

    /* ================= POLICY ENGINE ================= */
    PolicyEngineService,

    /* ================= OBSERVABILITY ================= */
    IamAuditService,
    IamEventService,

    /* ================= GUARDS ================= */
    JwtAuthGuard,
    RolesGuard,
    PermissionsGuard,
  ],

  exports: [
    AuthService,
    UserService,
    TokenService,
    PermissionService,
    PermissionResolver,
    SessionService,
    ApiKeyService,
    PolicyEngineService,
  ],
})
export class IamModule {}
