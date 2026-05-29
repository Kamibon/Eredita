import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useContext, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Context } from "../ContextProvider";

const InsertPlayers = () => {
  const context = useContext(Context);

  const { players, setPlayers } = context;

  const [name, setName] = useState("");
  const inputRef = useRef<React.ComponentRef<typeof TextInput> | null>(null);

  const insertPlayer = () => {
    if (players.length === 6) {
      alert("Non puoi inserire più di 6 giocatori!");
      return;
    }
    setPlayers([...players, { name: name, lives: 2 }]);
    setName("");
  };

  return (
    <LinearGradient
      colors={["#001219", "#003B5C", "#005F73"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView
        style={{
          backgroundColor: "#003B5C",
          flex: 1,
          paddingHorizontal: 8,
          paddingTop: 12,
        }}
      >
        <View
          style={{
            backgroundColor: "#FF6A13",
            borderColor: "white",
            borderRadius: 12,
            borderWidth: 1,
            paddingHorizontal: 12,
            paddingVertical: 16,
          }}
        >
          <Text style={{ textAlign: "center", color: "white" }}>
            {"Inserisci fino a 6 giocatori".toUpperCase()}
          </Text>
        </View>
        <TouchableOpacity
          style={{
            backgroundColor: "#FF6A13",
            borderRadius: 8,
            borderWidth: 1,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 16,
            paddingHorizontal: 12,
            paddingVertical: 48,
          }}
          onPress={() => inputRef.current?.focus?.()}
        >
          <TextInput
            ref={inputRef}
            style={{ fontSize: 48, fontStyle: "italic", fontWeight: 800 }}
            onChangeText={(text) => setName(text)}
            onSubmitEditing={insertPlayer}
            value={name.toUpperCase()}
          />
        </TouchableOpacity>
        <FlatList
          data={players}
          keyExtractor={(item) => item.name}
          contentContainerStyle={{
            gap: 8,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 12,
            paddingHorizontal: 16,
          }}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: "#FF6A13",
                borderColor: "white",
                borderRadius: 12,
                borderWidth: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 12,
                paddingVertical: 16,
                width: Dimensions.get("screen").width * 0.7,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 800 }}>
                {item.name.toUpperCase()}
              </Text>
            </View>
          )}
          ListFooterComponent={
            <TouchableOpacity
              disabled={
                context.players.length === 0 || context.players.length === 6
              }
              onPress={() => router.replace("/(game)/questions")}
            >
              <Ionicons color={"#FF6A13"} name="play" size={30} />
            </TouchableOpacity>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default InsertPlayers;
