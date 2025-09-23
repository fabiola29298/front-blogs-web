export interface UserDto {
  id: number;
  username: string;
  firstName: string;
  fullName: string;
  lastName: string;
  email: string;
  role: string;
  status: string;
  avatar?: string;
  bio: string;
  isEmailVerified: string;
  lastLoginAt: string;
  createdAt: string;
  updatedAt: string;
  provider: string;
}
