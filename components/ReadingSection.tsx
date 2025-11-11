
import React, { useState } from 'react';
import type { Unit, ReadingTask as ReadingTaskType, ReadingQuestion } from '../types';
import { UNIT_DATA } from '../constants';
import Card from './common/Card';
import Button from './common/Button';

interface ReadingSectionProps {
  unit: Unit;
}

// Sub-component to handle a single reading task and its state
const ReadingTaskComponent: React.FC<{ task: ReadingTaskType }> = ({ task }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (questionId: string, answer: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };
  
  const checkAnswer = (questionId: string, correctAnswer: string) => {
    return answers[questionId]?.trim().toLowerCase() === correctAnswer?.trim().toLowerCase();
  };
  
  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setAnswers({});
  };

  const renderQuestion = (q: ReadingQuestion, index: number) => {
    const userAnswer = answers[q.id];
    const isCorrect = submitted && checkAnswer(q.id, q.correctAnswer);

    return (
        <div key={q.id} className="py-3 border-t first:border-t-0">
            <p className="font-semibold">{index + 1}. {q.question}</p>
            
            {q.type === 'MCQ' && q.options && (
                <div className="flex flex-col space-y-2 mt-2 ml-4">
                    {q.options.map((option) => {
                        const isSelected = userAnswer === option;
                        return (
                             <label key={option} className={`flex items-center space-x-3 p-2 rounded cursor-pointer transition-colors ${
                                 submitted ? 
                                 (option === q.correctAnswer ? 'bg-green-100 ring-1 ring-green-400' : (isSelected ? 'bg-red-100' : 'bg-gray-50')) :
                                 (isSelected ? 'bg-indigo-100' : 'bg-gray-50 hover:bg-gray-100')
                             }`}>
                                <input
                                  type="radio"
                                  name={`${task.id}-${q.id}`}
                                  value={option}
                                  checked={isSelected}
                                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                  disabled={submitted}
                                  className="form-radio text-primary focus:ring-primary"
                                />
                                <span>{option}</span>
                            </label>
                        );
                    })}
                </div>
            )}

            {q.type === 'TF' && (
                 <div className="flex gap-4 mt-2 ml-4">
                    {['True', 'False'].map(option => {
                        const isSelected = userAnswer === option;
                        return (
                            <label key={option} className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium transition-colors ${
                                submitted ? 
                                (option === q.correctAnswer ? 'bg-green-500 text-white' : (isSelected ? 'bg-red-500 text-white' : 'bg-gray-200')) :
                                (isSelected ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300')
                            }`}>
                                <input 
                                    type="radio"
                                    name={`${task.id}-${q.id}`}
                                    value={option}
                                    checked={isSelected}
                                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                    className="sr-only"
                                    disabled={submitted}
                                />
                                {option}
                            </label>
                        );
                    })}
                </div>
            )}

            {submitted && !isCorrect && (
                <p className="text-sm text-green-700 mt-2 ml-4 font-bold">Correct answer: {q.correctAnswer}</p>
            )}
        </div>
    );
  };

  return (
    <Card className="p-4 sm:p-6 space-y-6">
      <h3 className="text-2xl font-bold">{task.title}</h3>
      <div className="prose max-w-none p-4 bg-gray-50 rounded-lg text-sm sm:text-base leading-relaxed">
        {task.passage.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <div className="space-y-2">
        {task.questions.map((q, index) => renderQuestion(q, index))}
      </div>
       <div className="mt-6 flex gap-4">
        <Button onClick={handleSubmit} disabled={submitted}>Check Answers</Button>
        <Button onClick={handleReset} variant="secondary" disabled={!submitted}>Try Again</Button>
      </div>
    </Card>
  );
};


const ReadingSection: React.FC<ReadingSectionProps> = ({ unit }) => {
  const readingTasks = UNIT_DATA.reading[unit.id] || [];

  if (!readingTasks || readingTasks.length === 0) {
    return <Card className="p-6"><p>No reading exercises available for this unit yet.</p></Card>;
  }

  return (
    <div className="space-y-8">
      {readingTasks.map((task: ReadingTaskType) => (
        <ReadingTaskComponent key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ReadingSection;