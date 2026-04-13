import { container, Container } from "@di/Container";
import { createContext, useContext } from "react";

const DIContext = createContext<Container>(container);

export const DIProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <DIContext.Provider value={container}>{children}</DIContext.Provider>;
};

// DI 컨테이너를 사용하기 위한 커스텀 훅
export const useDependencies = () => useContext(DIContext);
