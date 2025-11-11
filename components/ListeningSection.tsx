
import React, { useState } from 'react';
import type { Unit, ListeningTask, ListeningQuestion } from '../types';
import { UNIT_DATA } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import useTextToSpeech from '../hooks/useTextToSpeech';
import Spinner from './common/Spinner';
import { VolumeUpIcon } from './common/Icon';

interface ListeningSectionProps {
  unit: Unit;
}

const ListeningSection: React.FC<ListeningSectionProps> = ({ unit }) => {
  const tasks = UNIT_DATA.listening[unit.id] || [];
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  if (tasks.length === 0) {
    return <Card className="p-6"><p>No listening exercises available for this unit yet.</p></Card>;
  }

  const renderTask = (task: ListeningTask) => (
    <div key={task.id}>
      <h3 className="text-2xl font-bold">{task.title}</h3>
      <p className="text-gray-600">{task.instruction}</p>
      <TaskPlayer task={task} />
    </div>
  );

  return (
    <div className="space-y-8">
      {tasks.length > 1 && (
        <div className="flex justify-center border-b border-gray-200">
          {tasks.map((task, index) => (
            <button
              key={task.id}
              onClick={() => setActiveTaskIndex(index)}
              className={`px-4 py-2 text-sm font-medium focus:outline-none ${
                activeTaskIndex === index
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Task {index + 1}
            </button>
          ))}
        </div>
      )}
      <Card className="p-6">
        {renderTask(tasks[activeTaskIndex])}
      </Card>
    </div>
  );
};

const TaskPlayer: React.FC<{ task: ListeningTask }> = ({ task }) => {
  const { play, isLoading, isPlaying } = useTextToSpeech();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const renderQuestion = (q: ListeningQuestion, index: number) => {
    const isCorrect = submitted && answers[q.id]?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
    
    switch (q.type) {
      case 'MCQ':
        return (
          <div key={q.id}>
            <p className="font-semibold">{index + 1}. {q.question}</p>
            <div className="flex flex-col space-y-2 mt-2">
              {q.options?.map((option) => {
                const isSelected = answers[q.id] === option;
                return (
                  <label key={option} className={`flex items-center space-x-2 p-2 rounded cursor-pointer transition-colors ${
                      submitted ?
                      (option === q.correctAnswer ? 'bg-green-100 ring-1 ring-green-400' : (isSelected ? 'bg-red-100' : 'bg-gray-50')) :
                      (isSelected ? 'bg-indigo-100' : 'bg-gray-50 hover:bg-gray-100')
                  }`}>
                    <input
                      type="radio"
                      name={q.id}
                      value={option}
                      checked={isSelected}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      disabled={submitted}
                      className="form-radio text-primary focus:ring-primary"
                    />
                    <span>{option}</span>
                  </label>
                )
              })}
            </div>
          </div>
        );
      case 'TF':
        return (
          <div key={q.id}>
            <p className="font-semibold">{index + 1}. {q.question}</p>
            <div className="flex gap-4 mt-2">
              {['True', 'False'].map(option => {
                const isSelected = answers[q.id] === option;
                return (
                  <label key={option} className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium transition-colors ${
                      submitted ? 
                      (option === q.correctAnswer ? 'bg-green-500 text-white' : (isSelected ? 'bg-red-500 text-white' : 'bg-gray-200')) :
                      (isSelected ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300')
                  }`}>
                    <input 
                      type="radio"
                      name={q.id}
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
             {submitted && !isCorrect && <p className="text-sm text-green-700 mt-2 font-bold">Correct answer: {q.correctAnswer}</p>}
          </div>
        );
      case 'GAP_FILL':
        const parts = q.question?.split('_____') || [q.question || '', ''];
        return (
            <div key={q.id} className="items-center gap-2 py-2">
                <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold">{index + 1}. {parts[0]}</p>
                    <input 
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        disabled={submitted}
                        className={`p-1 border rounded w-40 ${submitted ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`}
                    />
                    {parts[1] && <p className="font-semibold">{parts[1]}</p>}
                </div>
                {submitted && !isCorrect && <p className="text-sm text-green-600 mt-1 ml-6">Correct answer: <strong>{q.correctAnswer}</strong></p>}
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Button onClick={() => play(task.transcript)} leftIcon={isLoading ? <Spinner size="sm" /> : <VolumeUpIcon />} disabled={isLoading || isPlaying}>
          {isLoading ? 'Loading...' : isPlaying ? 'Playing...' : 'Play Audio'}
        </Button>
      </div>
      <div className="space-y-4">
        {task.questions.map(renderQuestion)}
      </div>
      <div className="flex gap-4">
        <Button onClick={() => setSubmitted(true)} disabled={submitted}>Check Answers</Button>
        <Button onClick={() => { setSubmitted(false); setAnswers({}); }} variant="secondary">Try Again</Button>
      </div>
    </div>
  );
};


export default ListeningSection;