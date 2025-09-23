import { AuthResponseDto } from "../modules/auth/dtos/auth.dto";
import { LoginRequestDto } from "../modules/auth/dtos/login.dto";
import { OAuthRequestDto } from "../modules/auth/dtos/oauth.dto";
import { UserDto } from "../modules/users/dtos/user.dto";

// Mock user data
const mockUser = {
  id: "1",
  first_name: "Joe",
  last_name: "Doe",
  email: "test@example.com",
  name: "Test User",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  role: "admin",
  provider: "google",
  status: "Active",
  is_email_verified: true,
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

// Mock credentials for testing
const VALID_CREDENTIALS = {
  email: "test@example.com",
  password: "password123",
};

// Mock API responses
export class MockAuthAPI {
  private static instance: MockAuthAPI;
  private accessToken = "mock-access-token-12345";
  private refreshTokenn = "mock-refresh-token-12345";
  private isAuthenticated = false;

  static getInstance(): MockAuthAPI {
    if (!MockAuthAPI.instance) {
      MockAuthAPI.instance = new MockAuthAPI();
    }
    return MockAuthAPI.instance;
  }

  // Simulate network delay
  private async delay(ms: number = 1000): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async login(data: LoginRequestDto): Promise<AuthResponseDto> {
    await this.delay(1500); // Simulate API call

    // Validate credentials
    if (
      data.email !== VALID_CREDENTIALS.email ||
      data.password !== VALID_CREDENTIALS.password
    ) {
      throw new Error("Invalid email or password");
    }

    this.isAuthenticated = true;

    return {
      user: mockUser,
      access_token: this.accessToken,
      refresh_token: this.refreshTokenn,
      expires_at: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
      token_type: "Bearer",
    };
  }

  async logout(): Promise<void> {
    await this.delay(500);
    this.isAuthenticated = false;
  }

  async refreshToken(token: string): Promise<AuthResponseDto> {
    await this.delay(800);

    if (token !== this.refreshTokenn) {
      throw new Error("Invalid refresh token");
    }

    // Generate new tokens
    this.accessToken = `mock-access-token-${Date.now()}`;
    this.refreshTokenn = `mock-refresh-token-${Date.now()}`;

    return {
      user: mockUser,
      access_token: this.accessToken,
      refresh_token: this.refreshTokenn,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      token_type: "Bearer",
    };
  }

  async getCurrentUser(): Promise<{ user: typeof mockUser } | null> {
    await this.delay(300);

    if (!this.isAuthenticated) {
      return null;
    }

    return { user: mockUser };
  }

  async forgotPassword(email: string): Promise<void> {
    await this.delay(1000);
    console.log(`Password reset email sent to: ${email}`);
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await this.delay(1000);
    console.log(
      `Password reset for token: ${token}, new password length: ${password.length}`
    );
  }

  // Helper methods for testing
  reset(): void {
    this.isAuthenticated = false;
    this.accessToken = "mock-access-token-12345";
    this.refreshTokenn = "mock-refresh-token-12345";
  }

  getValidCredentials() {
    return VALID_CREDENTIALS;
  }

  async loginWithOAuth(data: OAuthRequestDto) {
    await this.delay(1500);

    const mockUser: UserDto = {
      id: `${data.provider}_${Date.now()}`,
      first_name: "discord user",
      last_name: "discord user",
      email: `user@${data.provider}.com`,
      name: `${
        data.provider.charAt(0).toUpperCase() + data.provider.slice(1)
      } User`,
      avatar:
        data.provider === "discord"
          ? "https://cdn.discordapp.com/embed/avatars/0.png"
          : `https://ui-avatars.com/api/?name=${data.provider}+User`,
      role: "admin",
      provider: "google",
      status: "Active",
      is_email_verified: true,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
    };

    this.isAuthenticated = true;

    return {
      user: mockUser,
      access_token: this.accessToken,
      refresh_token: this.refreshTokenn,
      expires_at: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
      token_type: "Bearer",
    };
  }
}
