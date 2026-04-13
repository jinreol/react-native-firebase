import { useDependencies } from "@presentation/context/DIContext";
import { useState } from "react";

export const useLogin = () => {
  const { loginUseCase } = useDependencies();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    try {
      await loginUseCase.execute(email, password);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    handleLogin,
    error,
    loading,
  };
};
