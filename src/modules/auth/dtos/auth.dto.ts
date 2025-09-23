import { UserDto } from "../../users/dtos/user.dto";

export interface AuthResponseDto {
  success: boolean;
  data: {
    user: UserDto;
    accessToken: string;
    refresh_token: string;
    refreshToken: string;
    expiresAt: string;
  }
}
