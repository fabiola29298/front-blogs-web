import { injectable, singleton } from "tsyringe";
import { LoginRequestDto } from "../dtos/login.dto";
import { Auth } from "../models/auth.model";
import { OAuthRequestDto, OAuthUrlResponseDto } from "../dtos/oauth.dto";
import { LoginRepoInterface } from "../interfaces/login.repository.interface";
import { UserMapper } from "../../users/mappers/user.mapper";
import { MockAuthAPI } from "@/src/lib/mock-server";
import { User } from "../../users/models/user.model";

@injectable()
@singleton()
export class MockLoginRepo implements LoginRepoInterface {
  private mockAPI = MockAuthAPI.getInstance();

  async login(data: LoginRequestDto): Promise<Auth> {
    const response = await this.mockAPI.login(data);

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      expiresAt: response.data.expiresAt,
    };
  }

  async logout(): Promise<void> {
    await this.mockAPI.logout();
  }

  async refreshToken(token: string): Promise<Auth> {
    const response = await this.mockAPI.refreshToken(token);

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      expiresAt: response.data.expiresAt,
    };
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.mockAPI.getCurrentUser();

    return UserMapper.fromDto(response.data.user);
  }

  async forgotPassword(email: string): Promise<void> {
    await this.mockAPI.forgotPassword(email);
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await this.mockAPI.resetPassword(token, password);
  }

  getOAuthUrl(
    provider: string,
    redirectUri: string
  ): Promise<OAuthUrlResponseDto> {
    throw new Error("Method not implemented." + provider + redirectUri);
  }

  async loginWithOAuth(data: OAuthRequestDto): Promise<Auth> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const response = await this.mockAPI.loginWithOAuth(data);

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: `mock-oauth-access-token-${data.provider}`,
      refreshToken: `mock-oauth-refresh-token-${data.provider}`,
      expiresAt: Date.now() + 3600000,
    };
  }
}
