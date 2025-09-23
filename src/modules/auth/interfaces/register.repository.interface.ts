import { User } from "@/src/interfaces/user.interface";
import { RegisterRequestDto } from "../dtos/register.dto";
import { SocialAuthRequestDto } from "../dtos/social.auth.dto";

export interface RegisterRepoInterface {
  register(data: RegisterRequestDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }>;

  socialAuth(data: SocialAuthRequestDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }>;
}
