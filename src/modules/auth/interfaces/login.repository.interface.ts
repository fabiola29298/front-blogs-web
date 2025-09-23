import { LoginRequestDto } from "../dtos/login.dto";
import { Auth } from "../models/auth.model";
import { OAuthRequestDto, OAuthUrlResponseDto } from "../dtos/oauth.dto";
import { User } from "@/src/interfaces/user.interface";

export interface LoginRepoInterface {
  login(data: LoginRequestDto): Promise<Auth>;

  logout(): Promise<void>;

  refreshToken(token: string): Promise<Auth>;

  getCurrentUser(): Promise<User>;

  forgotPassword(email: string): Promise<void>;

  resetPassword(token: string, password: string): Promise<void>;

  // OAuth methods
  getOAuthUrl(
    provider: string,
    redirectUri: string
  ): Promise<OAuthUrlResponseDto>;

  loginWithOAuth(data: OAuthRequestDto): Promise<Auth>;
}
