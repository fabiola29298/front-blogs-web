import moment from "moment";
import { UserDto } from "../dtos/user.dto";
import { User } from "../models/user.model";
import { UserRole } from "../models/role.model";
import { AuthProvider } from "../models/auth.provider";

export class UserMapper {
  /**
   * Maps an UserDto to a Domain User model.
   * @param dto - The DTO object received from the API.
   * @returns A Domain model object representing an User.
   */
  static fromDto(dto: UserDto): User {
    return {
      id: dto.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      name: `${dto.firstName} ${dto.lastName}`,
      email: dto.email,
      avatar: dto.avatar || undefined,
      status: dto.status,
      provider: AuthProvider.EMAIL,
      role: dto.role as UserRole,
      isEmailVerified: false,
      createdAt: moment(dto.createdAt),
      updatedAt: moment(dto.updatedAt),
    };
  }

  /**
   * Maps a Domain User model to a Partial DTO for sending to the API.
   * @param domain - The User profile data model object.
   * @returns A Partial DTO object ready for API consumption.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  static toDto(formData: Partial<unknown>): Partial<UserDto> {
    return {
      id: "string",
      first_name: "string",
      last_name: "string",
      email: "string",
      name: "string",
      avatar: "string",
      role: "string",
      provider: "string",
      status: "string",
      is_email_verified: false,
      created_at: new Date().toDateString(),
      updated_at: new Date().toDateString(),
    };
  }

  /**
   * Maps a Domain User model to a Partial DTO for sending to the API.
   * @param domain - The User profile data model object.
   * @returns A Partial DTO object ready for API consumption.
   */
  static toFormData(formData: Partial<unknown>): FormData {
    const form = new FormData();
    console.log(formData);

    return form;
  }
}
