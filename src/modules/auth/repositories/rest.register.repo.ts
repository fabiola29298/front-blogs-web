import { User } from "@/src/interfaces/user.interface";
import { RegisterRequestDto } from "../dtos/register.dto";
import { SocialAuthRequestDto } from "../dtos/social.auth.dto";
import { RegisterRepoInterface } from "../interfaces/register.repository.interface";

export class RestRegisterRepo implements RegisterRepoInterface {
  register(data: RegisterRequestDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }> {
    throw new Error("Method not implemented." + data);
  }

  socialAuth(data: SocialAuthRequestDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }> {
    throw new Error("Method not implemented." + data);
  }
}
