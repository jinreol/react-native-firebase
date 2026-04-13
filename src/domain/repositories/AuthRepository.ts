import { User } from "@domain/entities/User";

export interface AuthRepository {
  login(email: string, password: string): Promise<User>;
  signUp(email: string, password: string): Promise<User>;
  logout(): Promise<void>;
  onAuthStateChanged(callback: (user: User | null) => void): void;
}
