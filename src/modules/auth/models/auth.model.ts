import { User } from "../../users/models/user.model";

export interface Auth {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}
