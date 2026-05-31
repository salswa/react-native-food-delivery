import { NotFound } from "@/screens/NotFound";
import { Onboarding } from "@/screens/Onboarding";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthStack from "./AuthStack";
import MainTabNavigator from "./MainTabNavigator";

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Onboarding – always first screen */}
      <Stack.Screen name="Onboarding" component={Onboarding} />

      {/* Login – comes after onboarding */}
      <Stack.Screen name="AuthStack" component={AuthStack}></Stack.Screen>

      {/* Main App – only shown when authenticated */}
      <Stack.Screen name="NotFound" component={NotFound} />

      <Stack.Screen name="Main" component={MainTabNavigator} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
