import { useAuth } from "@presentation/context/AuthContext";
import { useDependencies } from "@presentation/context/DIContext";
import { useProfile } from "@presentation/hooks/useProfile";
import {
  View,
  Text,
  Button,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export const HomeScreen = () => {
  const { profile, loading } = useProfile();
  const { authRepository } = useDependencies();
  const { user } = useAuth();

  if (loading) return <ActivityIndicator />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <Text>User ID: {user?.id}</Text>
      <Text style={{ fontSize: 20 }}>안녕하세요, {profile?.nickname}님!</Text>
      <Text>이메일: {user?.email}</Text>
      <Text>가입일: {profile?.createdAt.toLocaleDateString()}</Text>
      <View style={{ marginTop: 20 }}>
        <Button
          title="Logout"
          onPress={() => authRepository.logout()}
          color="red"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
});
