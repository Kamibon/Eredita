import React, { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

interface Props {
  question: string;
  answers: string[];
  correct: string;
  handleAnswer: (selectedAnswer: string) => void;
}

const buttonBaseStyle = {
  alignItems: "center" as const,
  borderColor: "white" as const,
  borderRadius: 12,
  borderWidth: 1,
  marginHorizontal: 4,
  justifyContent: "center" as const,
  paddingHorizontal: 12,
  paddingVertical: 12,
  width: "48%" as const,
};

const containerStyle = {
  flexDirection: "column" as const,
  gap: 4,
  paddingHorizontal: 8,
};

const questionCardStyle = {
  backgroundColor: "#FF6A13",
  borderColor: "white" as const,
  borderRadius: 12,
  borderWidth: 1,
  paddingHorizontal: 12,
  paddingVertical: 16,
};

const contentContainerStyle = {
  gap: 4,
  paddingHorizontal: 12,
  rowGap: 8,
};

const Question = ({ question, answers, correct, handleAnswer }: Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const verifyAnswer = useCallback(
    (answer: string) => {
      setSelectedAnswer((current) => {
        if (current) return current;
        handleAnswer(answer);
        setTimeout(() => {
          setSelectedAnswer(null);
        }, 500);
        return answer;
      });
    },
    [handleAnswer],
  );

  const getButtonBackgroundColor = (item: string) => {
    if (!selectedAnswer) return "#FF6A13";
    return item === correct ? "green" : "gray";
  };

  return (
    <View style={containerStyle}>
      <View style={questionCardStyle}>
        <Text style={{ textAlign: "center", color: "white" }}>
          {question.toUpperCase()}
        </Text>
      </View>
      <FlatList
        data={answers}
        renderItem={({ item }) => (
          <TouchableOpacity
            disabled={Boolean(selectedAnswer)}
            onPress={() => verifyAnswer(item)}
            style={{
              ...buttonBaseStyle,
              backgroundColor: getButtonBackgroundColor(item),
            }}
          >
            <Text style={{ textAlign: "center", color: "white" }}>
              {item.toUpperCase()}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.toString()}
        numColumns={2}
        contentContainerStyle={contentContainerStyle}
      />
    </View>
  );
};

export default Question;
