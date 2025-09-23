import { injectable, singleton } from "tsyringe";
import { OAuthProvider, OAuthService } from "./oauth.service";
import { RestLoginRepo } from "../repositories/rest.login.repo";
import { useOAuthStore } from "../stores/oauth.store";
import { useAuthStore } from "../stores/auth.store";
import { MockLoginRepo } from "../repositories/mock.login.repo";

@injectable()
@singleton()
export class OAuthUseCase {
  constructor(
    private oauthService: OAuthService,
    // TODO uncomment RestLoginRepo to use rest API
    private authRepo: MockLoginRepo
  ) // private authRepo: RestLoginRepo
  {}

  async initiateOAuth(provider: OAuthProvider, redirectUri: string) {
    try {
      useOAuthStore.getState().setOAuthLoading(true);

      const state = this.oauthService.generateState();
      const url = this.oauthService.buildAuthUrl(provider, redirectUri, state);

      return {
        url,
        state,
        provider,
        redirectUri,
      };
    } catch (error) {
      throw error;
    } finally {
      useOAuthStore.getState().setOAuthLoading(false);
    }
  }

  async completeOAuth(code: string, receivedState: string) {
    try {
      useAuthStore.getState().setLoading(true);

      const {
        state: storedState,
        provider,
        redirectUri,
      } = useOAuthStore.getState();

      if (!storedState || !provider || !redirectUri) {
        throw new Error("OAuth state not found");
      }

      if (!this.oauthService.validateState(receivedState, storedState)) {
        throw new Error("Invalid OAuth state");
      }

      const authResponse = await this.authRepo.loginWithOAuth({
        provider: provider as OAuthProvider,
        code,
        redirect_uri: redirectUri,
        state: receivedState,
      });

      useAuthStore.getState().setAuth(authResponse);

      return authResponse;
    } catch (error) {
      throw error;
    } finally {
      useAuthStore.getState().setLoading(false);
      useOAuthStore.getState().clearOAuthState();
    }
  }
}
