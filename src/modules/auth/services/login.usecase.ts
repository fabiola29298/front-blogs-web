import { injectable, singleton } from "tsyringe";
import { LoginRequestDto } from "../dtos/login.dto";
import { useAuthStore } from "../stores/auth.store";
import { MockLoginRepo } from "../repositories/mock.login.repo";
import { RestLoginRepository } from "../repositories/rest.login.repo";

@injectable()
@singleton()
export class LoginUseCase {
  // TODO uncomment RestLoginRepo to use rest API
  // constructor(private authRepo: MockLoginRepo) {}
  constructor(private authRepo: RestLoginRepository) {}

  async login(data: LoginRequestDto) {
    try {
      useAuthStore.getState().setLoading(true);
      const authResponse = await this.authRepo.login(data);
      useAuthStore.getState().setAuth(authResponse);

      return authResponse;
    } catch (error) {
      throw error;
    } finally {
      useAuthStore.getState().setLoading(false);
    }
  }

  async logout() {
    try {
      await this.authRepo.logout();
      useAuthStore.getState().clearAuth();
    } catch (error) {
      // Even if logout fails on server, clear local state
      useAuthStore.getState().clearAuth();

      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const user = await this.authRepo.getCurrentUser();

      if (user) {
        useAuthStore.getState().setUser(user);
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  async refreshToken() {
    try {
      const { refreshToken } = useAuthStore.getState();
      if (!refreshToken) throw new Error("No refresh token available");

      const tokens = await this.authRepo.refreshToken(refreshToken);

      return tokens;
    } catch (error) {
      throw error;
    }
  }

  async forgotPassword(email: string) {
    return this.authRepo.forgotPassword(email);
  }

  async resetPassword(token: string, password: string) {
    return this.authRepo.resetPassword(token, password);
  }
}
