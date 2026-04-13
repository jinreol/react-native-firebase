import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { useAuth } from "@presentation/context/AuthContext";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { HomeScreen } from "@presentation/screens/HomeScreen";
import { LoginScreen } from "@presentation/screens/LoginScreen";
import { SignUpScreen } from "@presentation/screens/SignUpScreen";
import { PostListScreen } from "@presentation/screens/PostListScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const MainNavigator = () => {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <View>
        <ActivityIndicator />
      </View>
    );

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {user ? (
          // 인증된 사용자용 스택 (App Stack)
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "메인화면" }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ title: "로그인" }}
            />
            <Stack.Screen
              name="SignUp"
              component={SignUpScreen}
              options={{ title: "회원가입" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
