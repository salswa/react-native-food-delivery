import { Button, Text } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";

export function Onboarding() {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <Text>Onboarding Screen</Text>
      <Button onPress={() => navigation.navigate("Main")}>Go back</Button>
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
