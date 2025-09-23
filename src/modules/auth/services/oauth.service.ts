import { injectable, singleton } from "tsyringe";

export type OAuthProvider = "discord" | "google" | "facebook";

interface OAuthConfig {
  clientId: string;
  scope: string;
  authUrl: string;
  tokenUrl: string;
}

@injectable()
@singleton()
export class OAuthService {
  private readonly configs: Record<OAuthProvider, OAuthConfig> = {
    discord: {
      clientId: process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID!,
      scope: "identify email",
      // authUrl: "https://discord.com/api/oauth2/authorize",
      authUrl: "https://discord.com/oauth2/authorize",
      tokenUrl: "https://discord.com/api/oauth2/token",
    },
    google: {
      clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      scope: "openid email profile",
      authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
      tokenUrl: "https://oauth2.googleapis.com/token",
    },
    facebook: {
      clientId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID!,
      scope: "email",
      authUrl: "https://www.facebook.com/v18.0/dialog/oauth",
      tokenUrl: "https://graph.facebook.com/v18.0/oauth/access_token",
    },
  };

  generateState(): string {
    return crypto.randomUUID();
  }

  buildAuthUrl(
    provider: OAuthProvider,
    redirectUri: string,
    state: string
  ): string {
    const config = this.configs[provider];
    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: config.scope,
      state,
    });

    return `${config.authUrl}?${params.toString()}`;
  }

  validateState(receivedState: string, storedState: string): boolean {
    return receivedState === storedState;
  }

  getConfig(provider: OAuthProvider): OAuthConfig {
    return this.configs[provider];
  }
}
