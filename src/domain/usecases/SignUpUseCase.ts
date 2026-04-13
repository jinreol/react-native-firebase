import { AuthRepository } from "@domain/repositories/AuthRepository";
import { UserRepository } from "@domain/repositories/UserRepository";

export class SignUpUseCase {
  constructor(
    private authRepository: AuthRepository,
    private userRepository: UserRepository,
  ) {}

  async execute(
    email: string,
    password: string,
    confirmPassword: string,
    nickname: string,
  ) {
    if (!email.includes("@")) throw new Error("유효한 이메일 형식이 아닙니다.");
    if (password.length < 6)
      throw new Error("비밀번호는 6자리 이상이어야 합니다. ");
    if (password !== confirmPassword)
      throw new Error("비밀번호가 일치하지 않습니다.");
    if (nickname.length < 2)
      throw new Error("닉네임은 2글자 이상이어야 합니다.");

    // 1. Firebase Auth 가입
    const user = await this.authRepository.signUp(email, password);

    // 2. Firestore에 추가 정보 저장
    await this.userRepository.saveProfile({
      uid: user.id,
      email: email,
      nickname: nickname,
      createdAt: new Date(),
    });

    return user;
  }
}
