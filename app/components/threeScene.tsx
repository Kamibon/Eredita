import { Canvas } from "@react-three/fiber/native";
import React, { Suspense } from "react";
import { StyleSheet, View } from "react-native";
export default function ThreeScene() {
  return (
    <View style={styles.container}>
      <Canvas style={{ flex: 1 }} camera={{ position: [-2, 2.5, 5], fov: 30 }}>
        <color attach={"background"} args={["#512DA8"]} />
        <mesh>
          <boxGeometry args={[2, 2, 2]} />
          <meshBasicMaterial color={"pink"} />
        </mesh>
        <ambientLight />
        <Suspense></Suspense>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
