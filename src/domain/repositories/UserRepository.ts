import { UserProfile } from "@domain/entities/UserProfile";

export interface UserRepository {
  saveProfile(profile: UserProfile): Promise<void>;
  getProfile(uid: string): Promise<UserProfile | null>;
}

