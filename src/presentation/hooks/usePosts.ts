import { Post } from "@domain/entities/Post";
import { useAuth } from "@presentation/context/AuthContext";
import { useDependencies } from "@presentation/context/DIContext";
import { useCallback, useEffect, useState } from "react";

export const usePosts = () => {
  const { getPostsUseCase } = useDependencies();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  const fetchPosts = useCallback(async () => {
    setLoading(true);

    try {
      const id = user?.id;
      const data = await getPostsUseCase.execute(id);
      setPosts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [getPostsUseCase]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return { posts, loading, refetch: fetchPosts };
};
