import { useDependencies } from "@presentation/context/DIContext";
import { useState } from "react";

export const useSignUp = () => {
  const { signUpUseCase } = useDependencies();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [nickname, setNickName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setLoading(true);
    try {
      await signUpUseCase.execute(email, password, confirmPassword, nickname);
      alert("회원가입 성공!");
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    nickname,
    setNickName,
    handleSignUp,
    loading,
  };
};
