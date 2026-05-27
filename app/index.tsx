import { Text, View } from "react-native";
import ThreeScene from "./components/threeScene";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ThreeScene />
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
