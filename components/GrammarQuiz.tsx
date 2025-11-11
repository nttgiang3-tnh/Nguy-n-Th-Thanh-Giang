import React, { useState, useCallback, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { QuizQuestion, GrammarTask } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import Spinner from './common/Spinner';
import { ArrowRightIcon, RefreshIcon, ArrowLeftIcon } from './common/Icon';

interface GrammarQuizProps {
  task: GrammarTask;
  onBack: () => void;
}

const GrammarQuiz: React.FC<GrammarQuizProps> = ({ task, onBack }) => {
  const [quizState, setQuizState] = useState<'generating' | 'active' | 'finished'>('generating');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const generateQuiz = useCallback(async () => {
    // Reset state for regeneration
    setQuizState('generating');
    setError(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setScore(0);
    
    const prompt = `Generate exactly 10 multiple-choice grammar quiz questions testing the use of ${task.promptTopic}. For each question, provide one correct answer and three plausible but incorrect distractors. The questions should be suitable for a B1-level English student.`;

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
                question: { type: Type.STRING, description: 'The question text, often a sentence with a blank.' },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'An array of 4 possible answers (strings) to fill the blank.'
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
      
      const shuffledQuestions = parsedQuestions.map((q: QuizQuestion) => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
      }));

      setQuestions(shuffledQuestions);
      setQuizState('active');
    } catch (err) {
      console.error("Failed to generate quiz:", err);
      setError("Sorry, we couldn't generate the quiz. Please try again later.");
      setQuizState('finished'); // Go to finished state to show error and back button
    }
  }, [task.promptTopic]);
  
  useEffect(() => {
    generateQuiz();
  }, [generateQuiz]);

  const handleAnswerSelect = (option: string) => {
    if (selectedAnswer) return;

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

  const renderContent = () => {
    switch (quizState) {
      case 'generating':
        return (
          <div className="flex flex-col items-center justify-center h-64">
            <Spinner />
            <p className="mt-4 text-gray-600">Generating your grammar quiz...</p>
          </div>
        );

      case 'active':
        if (!questions[currentQuestionIndex]) {
            return (
                <div className="flex flex-col items-center justify-center h-64">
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
                  {error ? (
                    <>
                      <h3 className="text-2xl font-bold text-red-500">An Error Occurred</h3>
                      <p className="text-gray-600 mt-2">{error}</p>
                    </>
                  ) : (
                    <>
                      <h3 className="text-3xl font-bold text-primary">Task Complete!</h3>
                      <p className="text-xl mt-4">You scored</p>
                      <p className="text-5xl font-extrabold my-2">{score} / {questions.length}</p>
                      <p className="text-lg font-semibold text-gray-600">({percentage}%)</p>
                      
                      <div className="mt-6 text-left p-4 bg-secondary rounded-lg max-w-xl">
                          <h4 className="font-bold mb-2">Key Takeaway</h4>
                          <p className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: task.explanation }}></p>
                      </div>
                    </>
                  )}

                  <div className="flex gap-4 mt-8">
                    <Button onClick={onBack} leftIcon={<ArrowLeftIcon />} variant="secondary">
                      Back to Tasks
                    </Button>
                    <Button onClick={generateQuiz} leftIcon={<RefreshIcon/>}>
                        Try Again
                    </Button>
                  </div>
              </div>
          );
    }
  };

  return (
    <Card className="p-6 relative">
       {quizState !== 'generating' && (
         <button onClick={onBack} className="absolute top-4 left-4 text-gray-500 hover:text-primary p-2 rounded-full hover:bg-secondary transition-colors">
            <ArrowLeftIcon className="h-5 w-5" />
         </button>
       )}
      <h3 className="text-xl font-bold text-center mb-4">{task.title}</h3>
      {renderContent()}
    </Card>
  );
};

export default GrammarQuiz;
