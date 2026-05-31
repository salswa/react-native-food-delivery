import { Text } from "@react-navigation/elements";
import { StyleSheet, View } from "react-native";

export function Help() {
  return (
    <View style={styles.container}>
      <Text>Help Screen</Text>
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
