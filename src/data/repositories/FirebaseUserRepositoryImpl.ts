import { db } from "@data/datasources/firebaseConfig";
import { UserProfile } from "@domain/entities/UserProfile";
import { UserRepository } from "@domain/repositories/UserRepository";
import { doc, setDoc, getDoc } from "firebase/firestore";

export class FirestoreUserRepositoryImpl implements UserRepository {
  async saveProfile(profile: UserProfile): Promise<void> {
    // 'users' 캘렉션에 uid를 문서 ID로 저장
    const userDoc = doc(db, "users", profile.uid);
    await setDoc(userDoc, {
      nickname: profile.nickname,
      email: profile.email,
      createAt: profile.createdAt.toISOString(),
    });
  }

  async getProfile(uid: string): Promise<UserProfile | null> {
    const userDoc = doc(db, "users", uid);
    const snapshot = await getDoc(userDoc);

    if (snapshot.exists()) {
      const data = snapshot.data();
      return {
        uid: snapshot.id,
        email: data.email,
        nickname: data.nickname,
        createdAt: new Date(data.createAt),
      };
    }
    return null;
  }
}
