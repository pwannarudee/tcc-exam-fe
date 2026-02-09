export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface Choice {
  number: number;
  choiceText: string;
}

export interface Question {
  id: number;
  questionNumber: number;
  questionText: string;
  choices: Choice[];
}

export interface QuestionReq {
  questionText: string;
  choices: ChoiceReq[];
}

export interface ChoiceReq {
  number: number;
  choiceText: string;
}
