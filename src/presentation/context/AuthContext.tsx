import { User } from "@domain/entities/User";
import { createContext, useContext, useEffect, useState } from "react";
import { useDependencies } from "./DIContext";

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { authRepository } = useDependencies();

  useEffect(() => {
    authRepository.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
  }, [authRepository]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
