export default interface QuestionInt {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  type: "boolean" | "multiple";
}

export interface Player {
  name: string;
  lives: number;
}
