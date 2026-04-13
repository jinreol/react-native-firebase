import { Post } from "@domain/entities/Post";

export interface PostRepository {
  getPosts(uid: string): Promise<Post[]>;
}
