import React, { useContext, useEffect } from "react";

import { Context } from "../ContextProvider";
import QuizLayout from "./_quizLayout";

const TrueOrFalse = () => {
  const { players, setCurrentPlayer } = useContext(Context);

  useEffect(() => {
    setCurrentPlayer(players[0]);
  }, []);

  return <QuizLayout type="boolean" />;
};

export default TrueOrFalse;
