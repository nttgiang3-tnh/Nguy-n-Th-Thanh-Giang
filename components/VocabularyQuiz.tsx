import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { VocabularyItem, QuizQuestion } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import Spinner from './common/Spinner';
import { ArrowRightIcon, RefreshIcon } from './common/Icon';

interface VocabularyQuizProps {
  vocabulary: VocabularyItem[];
}

const VocabularyQuiz: React.FC<VocabularyQuizProps> = ({ vocabulary }) => {
  const [quizState, setQuizState] = useState<'idle' | 'generating' | 'active' | 'finished'>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const generateQuiz = useCallback(async () => {
    setQuizState('generating');
    setError(null);

    const wordList = vocabulary.map(v => `${v.word}: ${v.definition}`).join('\n');
    const prompt = `Generate exactly 20 multiple-choice vocabulary quiz questions based on the following word list. For each question, provide one correct answer and three plausible but incorrect distractors. The questions should test the definition or usage of the words. Here is the word list:\n\n${wordList}`;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING, description: 'The question text.' },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'An array of 4 possible answers (strings).'
                },
                correctAnswer: { type: Type.STRING, description: 'The correct answer string from the options.' }
              },
              required: ['question', 'options', 'correctAnswer'],
            },
          },
        },
      });

      const jsonStr = response.text.trim();
      const parsedQuestions = JSON.parse(jsonStr);
      
      // Shuffle options for each question
      const shuffledQuestions = parsedQuestions.map((q: QuizQuestion) => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));

      setQuestions(shuffledQuestions);
      setQuizState('active');
    } catch (err) {
      console.error("Failed to generate quiz:", err);
      setError("Sorry, we couldn't generate the quiz. Please try again later.");
      setQuizState('idle');
    }
  }, [vocabulary]);

  const handleAnswerSelect = (option: string) => {
    if (selectedAnswer) return; // Prevent changing answer

    const currentQuestion = questions[currentQuestionIndex];
    const correct = option === currentQuestion.correctAnswer;
    
    setSelectedAnswer(option);
    setIsCorrect(correct);
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      setQuizState('finished');
    }
  };

  const handleRestart = () => {
    setQuizState('idle');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setScore(0);
    setError(null);
  };

  const renderContent = () => {
    switch (quizState) {
      case 'generating':
        return (
          <div className="flex flex-col items-center justify-center h-48">
            <Spinner />
            <p className="mt-4 text-gray-600">Generating your quiz...</p>
          </div>
        );

      case 'active':
        if (!questions[currentQuestionIndex]) {
            return (
                <div className="flex flex-col items-center justify-center h-48">
                    <Spinner />
                    <p className="mt-4 text-gray-600">Loading question...</p>
                </div>
            )
        }
        const currentQuestion = questions[currentQuestionIndex];
        return (
          <div>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold text-gray-500">Question {currentQuestionIndex + 1} of {questions.length}</p>
              <p className="text-sm font-semibold text-primary">Score: {score}</p>
            </div>
            <h4 className="text-xl font-bold mb-6 text-center min-h-[56px] flex items-center justify-center">{currentQuestion.question}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => {
                let buttonClass = 'bg-white hover:bg-indigo-50 text-gray-800';
                if (selectedAnswer) {
                  if (option === currentQuestion.correctAnswer) {
                    buttonClass = 'bg-green-500 hover:bg-green-500 text-white';
                  } else if (option === selectedAnswer) {
                    buttonClass = 'bg-red-500 hover:bg-red-500 text-white';
                  } else {
                    buttonClass = 'bg-gray-200 hover:bg-gray-200 text-gray-500 opacity-70';
                  }
                }
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={!!selectedAnswer}
                    className={`w-full p-4 rounded-lg border-2 border-transparent text-left transition-all duration-200 font-medium ${buttonClass} disabled:cursor-not-allowed`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {selectedAnswer && (
              <div className="text-center mt-6">
                 <Button onClick={handleNextQuestion} rightIcon={<ArrowRightIcon />}>
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                 </Button>
              </div>
            )}
          </div>
        );
      
      case 'finished':
          const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
          return (
              <div className="flex flex-col items-center justify-center text-center py-8">
                  <h3 className="text-3xl font-bold text-primary">Quiz Complete!</h3>
                  <p className="text-xl mt-4">You scored</p>
                  <p className="text-5xl font-extrabold my-2">{score} / {questions.length}</p>
                  <p className="text-lg font-semibold text-gray-600">({percentage}%)</p>
                  <Button onClick={handleRestart} leftIcon={<RefreshIcon/>} className="mt-8" variant="secondary">
                      Try Again
                  </Button>
              </div>
          );

      case 'idle':
      default:
        return (
          <div className="text-center py-8">
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <h3 className="text-xl font-bold mb-2">Test Your Knowledge</h3>
            <p className="text-gray-600 mb-6">Take a 20-question quiz on this unit's vocabulary.</p>
            <Button onClick={generateQuiz} size="lg" disabled={vocabulary.length === 0}>
                {vocabulary.length > 0 ? 'Start Quiz' : 'No Vocabulary'}
            </Button>
          </div>
        );
    }
  };

  return (
    <Card className="p-6">
      {renderContent()}
    </Card>
  );
};

export default VocabularyQuiz;
