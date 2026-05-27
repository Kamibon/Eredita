import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const StartScreen = () => {
  return (
    <LinearGradient
      colors={["#001219", "#003B5C", "#005F73"]}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.container}>
        <View style={styles.cubeContainer}>
          <View style={styles.cubeOuter} />

          <View style={styles.cubeMiddle} />

          <View style={styles.cubeInner} />
        </View>

        <View style={styles.logoContainer}>
          <Text style={styles.title}>{"L'EREDITÀ"}</Text>

          <Text style={styles.subtitle}>IL QUIZ DEFINITIVO</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.playButton}
          onPress={() => router.replace("/(game)/insertPlayers")}
        >
          <LinearGradient
            colors={["#FFD60A", "#FFB703"]}
            style={styles.playGradient}
          >
            <Ionicons color="#001219" name="play" size={42} />
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>Tocca per iniziare</Text>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  cubeContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },

  cubeOuter: {
    position: "absolute",

    width: 280,
    height: 280,

    backgroundColor: "rgba(255,214,10,0.08)",

    borderWidth: 3,
    borderColor: "rgba(255,214,10,0.25)",

    transform: [{ rotate: "45deg" }],

    borderRadius: 30,
  },

  cubeMiddle: {
    position: "absolute",

    width: 220,
    height: 220,

    backgroundColor: "rgba(255,255,255,0.05)",

    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.15)",

    transform: [{ rotate: "45deg" }],

    borderRadius: 24,
  },

  cubeInner: {
    position: "absolute",

    width: 160,
    height: 160,

    backgroundColor: "rgba(255,214,10,0.12)",

    borderWidth: 2,
    borderColor: "rgba(255,214,10,0.35)",

    transform: [{ rotate: "45deg" }],

    borderRadius: 18,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },

  title: {
    color: "white",
    fontSize: 54,
    fontWeight: "900",
    letterSpacing: 4,

    textShadowColor: "#FFD60A",
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 18,
  },

  subtitle: {
    color: "#94D2BD",
    fontSize: 16,
    letterSpacing: 6,
    marginTop: 12,
    fontWeight: "700",
  },

  playButton: {
    shadowColor: "#FFD60A",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
  },

  playGradient: {
    width: 110,
    height: 110,
    borderRadius: 999,

    alignItems: "center",
    justifyContent: "center",

    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.25)",
  },

  footerText: {
    color: "rgba(255,255,255,0.7)",
    marginTop: 32,
    fontSize: 16,
    letterSpacing: 1,
  },
});
