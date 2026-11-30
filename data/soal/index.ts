import type { Question } from "@/types/question";
import { SOAL_TWK } from "./twk";
import { SOAL_TIU_VERBAL } from "./tiu-verbal";
import { SOAL_TIU_NUMERIK } from "./tiu-numerik";
import { SOAL_TIU_FIGURAL } from "./tiu-figural";
import { SOAL_TKP } from "./tkp";

export const STATIC_QUESTIONS: Question[] = [
  ...SOAL_TWK,
  ...SOAL_TIU_VERBAL,
  ...SOAL_TIU_NUMERIK,
  ...SOAL_TIU_FIGURAL,
  ...SOAL_TKP,
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  STATIC_QUESTIONS.map((q) => [q.id, q])
);
