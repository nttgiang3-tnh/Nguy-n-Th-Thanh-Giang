import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface UnitSection {
  id: string;
  title: string;
  component: React.FC<{ unit: Unit }>;
}

export interface Unit {
  id: string;
  title: string;
  topic: string;
  bannerUrl: string;
  sections: UnitSection[];
}

export interface VocabularyItem {
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface TranscriptEntry {
  source: 'user' | 'tutor';
  text: string;
  isFinal: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface SpeakingTask {
    id: string;
    title: string;
    instruction: string;
    suggestedPrompts: string[];
    systemInstruction: string;
}

//--- NEW INTERACTIVE TASK TYPES ---

// Grammar
export enum GrammarTaskType {
  MCQ = 'MCQ',
  TRANSFORM = 'TRANSFORM',
  CORRECT = 'CORRECT',
}

export interface GrammarTask {
    id: string;
    type: GrammarTaskType;
    title: string;
    instruction: string;
    content: any; // Could be array of questions, sentences, or a paragraph
    // Fix: Added optional properties to support the GrammarQuiz component.
    promptTopic?: string;
    explanation?: string;
}

// Writing
export enum WritingTaskType {
  ORDER = 'ORDER',
  TRANSFORM = 'TRANSFORM',
  PARAGRAPH = 'PARAGRAPH',
}
export interface WritingTask {
    id: string;
    type: WritingTaskType;
    title: string;
    instruction: string;
    content: any;
    modelAnswer?: any;
}


// Listening
export interface ListeningQuestion {
    id: string;
    type: 'MCQ' | 'TF' | 'GAP_FILL';
    question?: string; // For MCQ/TF
    options?: string[]; // For MCQ
    correctAnswer: string;
}
export interface ListeningTask {
    id: string;
    title: string;
    instruction: string;
    transcript: string;
    questions: ListeningQuestion[];
}

// FIX: Added ReadingTask and ReadingQuestion types
// Reading
export interface ReadingQuestion {
  id: string;
  type: 'MCQ' | 'TF';
  question: string;
  options?: string[]; // for MCQ
  correctAnswer: string;
}
export interface ReadingTask {
  id: string;
  title: string;
  passage: string;
  questions: ReadingQuestion[];
}


//--- END NEW INTERACTIVE TASK TYPES ---

export interface TestQuestion {
  id: string;
  part: 'Vocabulary' | 'Grammar' | 'Listening' | 'Writing';
  type: 'MCQ' | 'TF' | 'COMPLETE' | 'REWRITE' | 'WRITE';
  question: string;
  options?: string[];
  correctAnswer?: string;
}

export interface ListeningTestData {
  transcript: string;
  questions: TestQuestion[];
}

export interface TestYourselfData {
  vocabulary: TestQuestion[];
  grammar: TestQuestion[];
  listening: ListeningTestData;
  writing: TestQuestion[];
  closingMessage: string;
}

// --- MOCK TEST TYPES ---

export interface MockTestListeningPart1 {
  type: 'TF';
  questions: { id: string; statement: string }[];
}

export interface MockTestListeningPart2 {
  type: 'GAP_FILL';
  blanks: number;
}

export interface MockTestListening {
  title: string;
  transcript: string;
  part1: MockTestListeningPart1;
  part2: MockTestListeningPart2;
}

export interface MockTestCloze {
  id: string;
  passage: string;
  options: Record<string, string[]>;
}

export interface MockTestSentenceArrangement {
  id: string;
  sentences: string[];
}

export interface MockTestReading {
  passage: string;
  questions: {
    id: string;
    question: string;
    options: string[];
  }[];
}

export interface MockTestWritingPart1 {
  id: string;
  prompt: string;
}

export interface MockTestWritingPart2 {
  prompt: string;
}

export interface MockTestAnswerKey {
  listening: { part1: string[]; part2: string[] };
  useOfEnglish: {
    cloze1: string[];
    cloze2: string[];
    arrangement: string[];
  };
  reading: string[];
  writing: {
    part1: string[];
    part2: string; // Model answer
  };
}

export interface MockTest {
  id: string;
  title: string;
  listening: MockTestListening;
  cloze1: MockTestCloze;
  cloze2: MockTestCloze;
  sentenceArrangement: MockTestSentenceArrangement[];
  reading: MockTestReading;
  writingPart1: MockTestWritingPart1[];
  writingPart2: MockTestWritingPart2;
  answerKey: MockTestAnswerKey;
}
