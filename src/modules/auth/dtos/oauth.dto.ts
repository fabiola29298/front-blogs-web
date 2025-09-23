import { User } from "@/modules/users/models/user.model";

export interface OAuthRequestDto {
  provider: "discord" | "google" | "facebook";
  code: string;
  redirect_uri: string;
  state?: string;
}

export interface OAuthResponseDto {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: User;
}

export interface OAuthUrlResponseDto {
  url: string;
  state: string;
}
