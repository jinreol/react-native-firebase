import { FirebaseAuthRepositoryImpl } from "@data/repositories/FirebaseAuthRepositoryImpl";
import { FirestorePostRepositoryImpl } from "@data/repositories/FirebasePostRepositoryImpl";
import { FirestoreUserRepositoryImpl } from "@data/repositories/FirebaseUserRepositoryImpl";
import { AuthRepository } from "@domain/repositories/AuthRepository";
import { PostRepository } from "@domain/repositories/PostRepository";
import { UserRepository } from "@domain/repositories/UserRepository";
import { GetPostsUseCase } from "@domain/usecases/GetPostsUseCase";
import { GetProfileUseCase } from "@domain/usecases/GetProfileUseCase";
import { LoginUseCase } from "@domain/usecases/LoginUseCase";
import { SignUpUseCase } from "@domain/usecases/SignUpUseCase";

// 1. Repository 구현체 생성
const authRepository: AuthRepository = new FirebaseAuthRepositoryImpl();
const userRepository: UserRepository = new FirestoreUserRepositoryImpl();
const postRepository: PostRepository = new FirestorePostRepositoryImpl();

// 2. UseCase에 Repository 주입
const loginUseCase = new LoginUseCase(authRepository);
const signUpUseCase = new SignUpUseCase(authRepository, userRepository);
const getProfileUseCase = new GetProfileUseCase(userRepository);
const getPostsUseCase = new GetPostsUseCase(postRepository);

// 3. 외부에서 사용할 객체들을 묶어서 내보냄
export const container = {
  authRepository,
  userRepository,
  loginUseCase,
  signUpUseCase,
  getProfileUseCase,
  getPostsUseCase,
};

export type Container = typeof container;
