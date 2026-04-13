import { AuthProvider } from "@presentation/context/AuthContext";
import { DIProvider } from "@presentation/context/DIContext";
import { MainNavigator } from "@presentation/navigation/MainNavigator";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    // DI 컨테이너를 가장 먼저 제공
    <DIProvider>
      {/* 2. 인증 상태 컨택스트 설정 */}
      <AuthProvider>
        {/* 3. 네비게이션 실행 */}
        <MainNavigator />
      </AuthProvider>
    </DIProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
