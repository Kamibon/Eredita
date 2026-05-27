import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useContext } from "react";
import {
    Dimensions,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { decodeHTMLEntity, sort } from "../_utils/utils";
import Question from "../components/question";
import { Context } from "../ContextProvider";
import { useGame } from "../hooks/useGame";

const { width } = Dimensions.get("window");

const QuizLayout = ({ type }: { type: "boolean" | "multiple" }) => {
  const { players, currentPlayer, setCurrentPlayer } = useContext(Context);

  const { currentQuestion, setCurrentQuestion, index, setIndex, questions } =
    useGame(type);

  const progress = questions ? ((index + 1) / questions.length) * 100 : 100;

  const toNextPlayer = () => {
    let next = players[players.indexOf(currentPlayer) + 1];

    if (next) setCurrentPlayer(next);
    else setCurrentPlayer(players[0]);
  };

  return (
    <LinearGradient
      colors={["#001219", "#003B5C", "#005F73"]}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.turnText}>È IL TUO TURNO</Text>

          <Text style={styles.playerName}>
            {currentPlayer?.name?.toUpperCase()}
          </Text>
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              Domanda {index + 1} / {questions.length}
            </Text>

            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBar, { width: `${progress}%` }]} />
            </View>
          </View>
        </View>
        <View style={styles.questionContainer}>
          {currentQuestion && (
            <Question
              question={decodeHTMLEntity(currentQuestion.question)}
              answers={sort([
                ...currentQuestion.incorrect_answers.map((el) =>
                  decodeHTMLEntity(el),
                ),
                decodeHTMLEntity(currentQuestion.correct_answer),
              ])}
              correct={decodeHTMLEntity(currentQuestion.correct_answer)}
              handleAnswer={() => {
                setTimeout(() => {
                  setCurrentQuestion(questions[index + 1]);

                  setIndex((prev) => prev + 1);

                  toNextPlayer();
                }, 1000);
              }}
            />
          )}
        </View>
        <TouchableOpacity
          style={styles.switchButton}
          onPress={() =>
            router.navigate(
              type === "multiple" ? "/(game)/trueOrFalse" : "/(game)/questions",
            )
          }
        >
          <Text style={styles.switchButtonText}>
            {type === "multiple"
              ? "MODALITÀ VERO/FALSO"
              : "MODALITÀ A SCELTA MULTIPLA"}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default QuizLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  turnText: {
    color: "#94D2BD",
    fontSize: 14,
    letterSpacing: 2,
    marginBottom: 8,
    fontWeight: "700",
  },

  playerName: {
    color: "white",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 2,
    textShadowColor: "#FFD60A",
    textShadowOffset: {
      width: 0,
      height: 0,
    },
    textShadowRadius: 10,
  },

  scoreBoard: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  playerCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    width: width * 0.27,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },

  activePlayerCard: {
    borderColor: "#FFD60A",
    backgroundColor: "rgba(255,214,10,0.15)",
  },

  playerCardName: {
    color: "white",
    fontWeight: "700",
    marginBottom: 6,
  },

  playerCardScore: {
    color: "#FFD60A",
    fontSize: 24,
    fontWeight: "900",
  },

  progressContainer: {
    marginBottom: 30,
  },

  progressText: {
    color: "white",
    marginBottom: 10,
    fontWeight: "600",
    textAlign: "center",
  },

  progressBarBackground: {
    height: 12,
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 999,
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    backgroundColor: "#FFD60A",
    borderRadius: 999,
  },

  questionContainer: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 40,
  },
  switchButton: {
    backgroundColor: "#FFD60A",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 20,

    shadowColor: "#FFD60A",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },

  switchButtonText: {
    color: "#001219",
    fontWeight: "900",
    fontSize: 16,
    letterSpacing: 1,
  },
});
