import { UserProfile } from "@domain/entities/UserProfile";
import { useAuth } from "@presentation/context/AuthContext";
import { useDependencies } from "@presentation/context/DIContext";
import { useEffect, useState } from "react";

export const useProfile = () => {
  const { getProfileUseCase } = useDependencies();
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      getProfileUseCase
        .execute(user.id)
        .then(setProfile)
        .finally(() => setLoading(false));
    }
  }, [user]);

  return { profile, loading };
};
