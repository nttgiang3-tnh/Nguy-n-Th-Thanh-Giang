
import React, { useState } from 'react';
import type { Unit, GrammarTask } from '../types';
import { UNIT_DATA } from '../constants';
import { GrammarTaskType } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import GrammarQuiz from './GrammarQuiz';

interface GrammarSectionProps {
  unit: Unit;
}

const GrammarSection: React.FC<GrammarSectionProps> = ({ unit }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [showQuiz, setShowQuiz] = useState<GrammarTask | null>(null);
  const tasks = UNIT_DATA.grammar[unit.id] || [];

  if (tasks.length === 0) {
    return <Card className="p-6"><p>No grammar exercises available for this unit yet.</p></Card>;
  }
  
  if (showQuiz) {
    return <GrammarQuiz task={showQuiz} onBack={() => setShowQuiz(null)} />;
  }

  const renderTaskContent = (task: GrammarTask) => {
    switch (task.type) {
      case GrammarTaskType.MCQ:
        return <MCQTask task={task} />;
      case GrammarTaskType.TRANSFORM:
        return <TransformTask task={task} />;
      case GrammarTaskType.CORRECT:
        return <CorrectTask task={task} />;
      default:
        // FIX: Check for promptTopic to identify AI quiz tasks
        if (task.promptTopic) {
             return (
                <Card className="p-6 text-center">
                    <h4 className="text-lg font-bold">{task.title}</h4>
                    <p className="text-gray-600 my-4">{task.instruction}</p>
                    <Button onClick={() => setShowQuiz(task)}>Start AI Generated Quiz</Button>
                </Card>
             );
        }
        return <p>Task type not supported.</p>;
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Grammar Practice for "{unit.topic}"</h3>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {tasks.map((task, index) => (
            <button
              key={task.id}
              onClick={() => setActiveTab(index)}
              className={`${
                activeTab === index
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm focus:outline-none`}
            >
              {task.title}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        {tasks[activeTab] && renderTaskContent(tasks[activeTab])}
      </div>
    </div>
  );
};

// Sub-component for MCQ Task
const MCQTask: React.FC<{ task: GrammarTask }> = ({ task }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const questions = task.content;

  const handleSelect = (qId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [qId]: answer }));
  };

  return (
    <Card className="p-6">
      <p className="text-gray-600 mb-4">{task.instruction}</p>
      {questions.map((q: any, index: number) => (
        <div key={q.id} className="mb-4 border-t pt-4">
          <p className="font-semibold">{index + 1}. {q.question}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
            {q.options.map((option: string) => {
                const isCorrect = option === q.correctAnswer;
                const isSelected = answers[q.id] === option;
                return (
                    <button
                        key={option}
                        onClick={() => handleSelect(q.id, option)}
                        disabled={submitted}
                        className={`p-2 rounded text-left text-sm transition-colors ${
                            submitted
                                ? isCorrect ? 'bg-green-200 text-green-800 ring-2 ring-green-500' : isSelected ? 'bg-red-200 text-red-800' : 'bg-gray-100'
                                : isSelected ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                    >
                    {option}
                    </button>
                )
            })}
          </div>
        </div>
      ))}
       <div className="mt-6 flex gap-4">
        <Button onClick={() => setSubmitted(true)} disabled={submitted}>Check Answers</Button>
        <Button onClick={() => { setSubmitted(false); setAnswers({}); }} variant="secondary">Try Again</Button>
      </div>
    </Card>
  );
};

// Sub-component for Sentence Transformation Task
const TransformTask: React.FC<{ task: GrammarTask }> = ({ task }) => {
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const sentences = task.content;

    return (
        <Card className="p-6">
            <p className="text-gray-600 mb-4">{task.instruction}</p>
            {sentences.map((s: any, index: number) => {
                 const isCorrect = submitted && answers[s.id]?.trim().toLowerCase() === s.correctAnswer.trim().toLowerCase();
                return (
                    <div key={s.id} className="mb-4 border-t pt-4">
                        <p className="font-semibold">{index + 1}. {s.original}</p>
                        <input
                            type="text"
                            value={answers[s.id] || ''}
                            onChange={(e) => setAnswers(prev => ({...prev, [s.id]: e.target.value}))}
                            disabled={submitted}
                            className={`w-full mt-2 p-2 border rounded ${submitted ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`}
                        />
                        {submitted && !isCorrect && <p className="text-sm text-green-600 mt-1">Correct answer: <strong>{s.correctAnswer}</strong></p>}
                    </div>
                )
            })}
             <div className="mt-6 flex gap-4">
                <Button onClick={() => setSubmitted(true)} disabled={submitted}>Check Answers</Button>
                <Button onClick={() => { setSubmitted(false); setAnswers({}); }} variant="secondary">Try Again</Button>
            </div>
        </Card>
    )
};

// Sub-component for Error Correction Task
const CorrectTask: React.FC<{ task: GrammarTask }> = ({ task }) => {
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const { paragraph, mistakes } = task.content;

    return (
        <Card className="p-6">
            <p className="text-gray-600 mb-4">{task.instruction}</p>
            <p className="mb-4 bg-secondary p-4 rounded-lg italic">{paragraph}</p>
            {mistakes.map((m: any, index: number) => {
                 const isCorrect = submitted && answers[m.id]?.trim().toLowerCase() === m.correct.trim().toLowerCase();
                return (
                    <div key={m.id} className="mb-3 flex items-center gap-4">
                        <span className="font-semibold">{index + 1}. <span className="text-red-500 line-through">{m.incorrect}</span> → </span>
                        <input
                            type="text"
                            value={answers[m.id] || ''}
                            onChange={(e) => setAnswers(prev => ({...prev, [m.id]: e.target.value}))}
                            disabled={submitted}
                             className={`w-full p-2 border rounded ${submitted ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`}
                        />
                    </div>
                )
            })}
             <div className="mt-6 flex gap-4">
                <Button onClick={() => setSubmitted(true)} disabled={submitted}>Check Answers</Button>
                <Button onClick={() => { setSubmitted(false); setAnswers({}); }} variant="secondary">Try Again</Button>
            </div>
        </Card>
    )
};

export default GrammarSection;