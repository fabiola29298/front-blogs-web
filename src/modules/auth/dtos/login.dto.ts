export interface LoginRequestDto {
  identifier: string;
  password: string;
  remember_me?: boolean;
}
