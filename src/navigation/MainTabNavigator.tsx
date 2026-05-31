import { Cart } from "@/screens/Cart";
import { Search } from "@/screens/Search";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import HomeStack from "./HomeStack";
import ProfileDrawer from "./ProfileDrawer";

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();

  const cartItemCount = 3; // replace with real state

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: "#FF6B35",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          height: 60,
          paddingBottom: 100,
          paddingTop: 8,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#EEEEEE",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={Search}
        options={{
          tabBarLabel: "Search",
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name={focused ? "magnify" : "magnify"}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={Cart}
        options={{
          tabBarLabel: "Orders",
          tabBarBadge: cartItemCount > 0 ? cartItemCount : "",
          tabBarBadgeStyle: {
            backgroundColor: "#D63031",
            fontSize: 10,
            minWidth: 18,
            height: 18,
            lineHeight: 18,
          },
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name={focused ? "clipboard-text" : "clipboard-text-outline"}
                size={size}
                color={color}
              />
            );
          },
        }}
      />

      <Tab.Screen
        name="ProfileTab"
        component={ProfileDrawer}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name={focused ? "account" : "account-outline"}
                size={size}
                color={color}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
