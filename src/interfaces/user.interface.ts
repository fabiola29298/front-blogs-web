// src/interfaces/user.interface.ts


export interface User {
  id: string;
  name: string;
  last_name: string;
  nickname: string;
  email: string;
  password: string; 
  discord_handle: string;
  avatar_url: string;  
  role: Role;
  created_at: Date;
  updated_at: Date;
}

export type Role = 'Admin'|'User';