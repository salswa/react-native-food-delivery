import { Help } from "@/screens/Help";
import { MyOrders } from "@/screens/MyOrders";
import { Profile } from "@/screens/Profile";
import { Settings } from "@/screens/Settings";
import { createDrawerNavigator } from "@react-navigation/drawer";

const Drawer = createDrawerNavigator();

const ProfileDrawer = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Profile" component={Profile} />
      <Drawer.Screen name="MyOrders" component={MyOrders} />
      <Drawer.Screen name="Settings" component={Settings} />
      <Drawer.Screen name="Help" component={Help} />
    </Drawer.Navigator>
  );
};

export default ProfileDrawer;
