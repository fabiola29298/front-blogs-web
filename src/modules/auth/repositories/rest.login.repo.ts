import { injectable, singleton } from "tsyringe";
import { LoginRequestDto } from "../dtos/login.dto";
import { Auth } from "../models/auth.model";
import { AuthResponseDto } from "../dtos/auth.dto";
import { UserMapper } from "../../users/mappers/user.mapper";
import { OAuthRequestDto, OAuthUrlResponseDto } from "../dtos/oauth.dto";
import { LoginRepoInterface } from "../interfaces/login.repository.interface";
import { httpClient as http } from "@/src/services/http";
import { User } from "@/src/interfaces/user.interface";

@injectable()
@singleton()
export class RestLoginRepository implements LoginRepoInterface {
  private readonly baseUrl = "/api/v1";

  async login(data: LoginRequestDto): Promise<Auth> {
    const response = await http.post<AuthResponseDto>(
      `${this.baseUrl}/auth/login`,
      data
    );

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      expiresAt: response.data.expiresAt,
    };
  }

  async logout(): Promise<void> {
    await http.post(`${this.baseUrl}/auth/logout`);
  }

  async refreshToken(token: string): Promise<Auth> {
    // const response = await http.post<Omit<AuthResponseDto, "user">>(
    const response = await http.post<AuthResponseDto>(
      `${this.baseUrl}/auth/refresh`,
      {
        refresh_token: token,
      }
    );

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      expiresAt: response.data.expiresAt,
    };
  }

  async getCurrentUser(): Promise<User> {
    const response = await http.get<{ user: User }>(`${this.baseUrl}/me`);

    return response.user;
  }

  async forgotPassword(email: string): Promise<void> {
    await http.post(`${this.baseUrl}/forgot-password`, { email });
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await http.post(`${this.baseUrl}/reset-password`, {
      token,
      password,
    });
  }

  getOAuthUrl(
    provider: string,
    redirectUri: string
  ): Promise<OAuthUrlResponseDto> {
    throw new Error("Method not implemented." + provider + redirectUri);
  }

  async loginWithOAuth(data: OAuthRequestDto): Promise<Auth> {
    const response = await http.post<AuthResponseDto>(
      `${this.baseUrl}/oauth/discord`,
      {
        provider: data.provider,
        code: data.code,
        redirectUri: data.redirect_uri,
        state: data.state,
      }
    );

    return {
      user: UserMapper.fromDto(response.data.user),
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      expiresAt: response.data.expiresAt,
    };
  }
}
