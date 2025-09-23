export interface SocialAuthRequestDto {
  provider: "google" | "github" | "twitter" | "discord";
  code?: string;
  state?: string;
}
