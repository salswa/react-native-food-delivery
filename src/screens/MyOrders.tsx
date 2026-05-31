import { Text } from "@react-navigation/elements";
import { StyleSheet, View } from "react-native";

export function MyOrders() {
  return (
    <View style={styles.container}>
      <Text>MyOrders Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
