import { RegisterRequestDto } from "../dtos/register.dto";
import { SocialAuthRequestDto } from "../dtos/social.auth.dto";
import { RegisterRepoPort } from "../interfaces/register.repository.interface";

export class RegisterUseCase {
  constructor(private authRepo: RegisterRepoPort) {}

  async register(data: RegisterRequestDto) {
    try {
      const authResponse = await this.authRepo.register(data);

      return authResponse;
    } catch (error) {
      throw error;
    }
  }

  async socialAuth(data: SocialAuthRequestDto) {
    try {
      const authResponse = await this.authRepo.socialAuth(data);

      return authResponse;
    } catch (error) {
      throw error;
    }
  }
}
