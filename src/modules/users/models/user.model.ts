import { Moment } from "moment";
import { UserRole } from "./role.model";
import { AuthProvider } from "./auth.provider";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  name: string;
  status: string;
  avatar?: string;
  role: UserRole;
  provider: AuthProvider;
  isEmailVerified: boolean;
  createdAt: Moment;
  updatedAt: Moment;
}
