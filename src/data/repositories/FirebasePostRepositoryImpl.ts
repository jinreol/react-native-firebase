import { db } from "@data/datasources/firebaseConfig";
import { Post } from "@domain/entities/Post";
import { PostRepository } from "@domain/repositories/PostRepository";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

export class FirestorePostRepositoryImpl implements PostRepository {
  async getPosts(uid: string): Promise<Post[]> {
    const postscol = collection(db, "users", uid, "posts");
    // 작성일 순으로 정렬하여 가져오기
    const q = query(postscol, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title,
        content: data.content,
        authorId: data.authorId,
        createdAt: data.createdAt?.toDate() || new Date(), // Firestore Timestamp를 Date로 변환
      };
    });
  }
}
