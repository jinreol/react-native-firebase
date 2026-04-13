import { useLogin } from "@presentation/hooks/useLogin";
import { RootStackParamList } from "@presentation/navigation/types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { View, Text, TextInput, StyleSheet, Button } from "react-native";

export const LoginScreen = () => {
  const { email, setEmail, password, setPassword, handleLogin, error } =
    useLogin();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <Button title="Login" onPress={handleLogin} />

      <View style={{ marginTop: 10 }}>
        <Button
          title="계정이 없으신가요? 회원가입"
          onPress={() => navigation.navigate("SignUp")}
          color="#666"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 8 },
});
