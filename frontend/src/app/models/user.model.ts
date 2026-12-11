export type UserRole = 'analyst' | 'admin';

export interface IUser {
  id: number;
  username: string;
  role: UserRole;
}
