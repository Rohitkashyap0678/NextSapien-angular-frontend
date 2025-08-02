export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING_VERIFICATION = 'pending_verification',
}

export interface IUser {
  readonly id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  profileImage?: string;
  role: UserRole;
  status: UserStatus;
  isEmailVerified: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  tokenType: string;
}

export interface IAuthResponse {
  user: IUser;
  tokens: IAuthTokens;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
}

export interface IUpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  profileImage?: string;
}

export interface IChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface IUserFilterOptions {
  role?: UserRole;
  status?: UserStatus;
  isEmailVerified?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface IUserListResponse {
  users: IUser[];
  total: number;
  limit: number;
  offset: number;
} 