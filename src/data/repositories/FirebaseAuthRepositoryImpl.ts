import { auth } from "@data/datasources/firebaseConfig";
import { User } from "@domain/entities/User";
import { AuthRepository } from "@domain/repositories/AuthRepository";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

export class FirebaseAuthRepositoryImpl implements AuthRepository {
  // 로그인
  async login(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return { id: credential.user.uid, email: credential.user.email };
  }

  // 회원가입
  async signUp(email: string, password: string): Promise<User> {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return { id: credential.user.uid, email: credential.user.email };
  }

  // 로그아웃
  async logout(): Promise<void> {
    await signOut(auth);
  }

  // 회원 auth 상태 변화 리스너
  onAuthStateChanged(callback: (user: User | null) => void): void {
    onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        callback({ id: firebaseUser.uid, email: firebaseUser.email });
      } else {
        callback(null);
      }
    });
  }
}
