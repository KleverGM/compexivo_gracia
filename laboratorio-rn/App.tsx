import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import TestCatalogScreen from "./src/screens/TestCatalogScreen";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  TestCatalog: undefined;
  LabOrderEvents: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Menú" }} />
        <Stack.Screen name="TestCatalog" component={TestCatalogScreen} options={{ title: "Test Catalog" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}