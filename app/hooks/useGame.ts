import { useEffect, useState } from "react";
import QuestionInt from "../_interfaces/interfaces";

export const useGame = (type: "boolean" | "multiple") => {
  const [questions, setQuestions] = useState<QuestionInt[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionInt | null>(
    null,
  );
  const [index, setIndex] = useState(0);

  const fetchQuestions = async () => {
    try {
      const res = await fetch(
        `https://opentdb.com/api.php?amount=50&type=${type}`,
      );
      const data = (await res.json()).results;
      setQuestions(data);
      if (index === 50) {
        setIndex(0);
        setCurrentQuestion(data[0]);
        return;
      }
      setCurrentQuestion(data[index]);
    } catch (error) {
      alert(error);
      //throw error;
    }
  };

  useEffect(() => {
    if (index === 0 || index % 50 === 0) {
      fetchQuestions();
    }
  }, [index]);

  return {
    questions,
    setQuestions,
    currentQuestion,
    setCurrentQuestion,
    index,
    setIndex,
  };
};
