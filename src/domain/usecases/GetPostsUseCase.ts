import { Post } from "@domain/entities/Post";
import { PostRepository } from "@domain/repositories/PostRepository";

export class GetPostsUseCase {
  constructor(private postRepository: PostRepository) {}

  async execute(uid?: string | null): Promise<Post[]> {
    if (!uid) {
      return [];
    }

    return await this.postRepository.getPosts(uid);
  }
}
