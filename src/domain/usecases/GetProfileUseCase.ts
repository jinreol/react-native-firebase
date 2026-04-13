import { UserRepository } from "@domain/repositories/UserRepository";

export class GetProfileUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(uid: string) {
    return await this.userRepository.getProfile(uid);
  }
}
