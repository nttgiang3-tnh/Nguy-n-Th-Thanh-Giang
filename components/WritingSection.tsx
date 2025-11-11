
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Unit, WritingTask } from '../types';
import { UNIT_DATA } from '../constants';
import { WritingTaskType } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import Spinner from './common/Spinner';

interface WritingSectionProps {
  unit: Unit;
}

const WritingSection: React.FC<WritingSectionProps> = ({ unit }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tasks = UNIT_DATA.writing[unit.id] || [];

  if (tasks.length === 0) {
    return <Card className="p-6"><p>No writing exercises available for this unit yet.</p></Card>;
  }

  const renderTaskContent = (task: WritingTask) => {
    switch (task.type) {
      case WritingTaskType.ORDER:
        return <OrderTask task={task} />;
      case WritingTaskType.TRANSFORM:
        return <TransformTask task={task} />;
      case WritingTaskType.PARAGRAPH:
        return <ParagraphTask task={task} />;
      default:
        return <p>Task type not supported.</p>;
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Writing Practice for "{unit.topic}"</h3>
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

// Sub-component for Sentence Ordering Task
const OrderTask: React.FC<{ task: WritingTask }> = ({ task }) => {
  const [userOrder, setUserOrder] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const sentences = task.content as string[];
  const correctAnswer = task.modelAnswer as string[];

  const handleDrop = (e: React.DragEvent<HTMLLIElement>, index: number) => {
    e.preventDefault();
    const draggedItem = e.dataTransfer.getData('text/plain');
    if (draggedItem === sentences[index]) return;
    const newOrder = [...userOrder];
    const oldIndex = newOrder.indexOf(draggedItem);
    newOrder.splice(oldIndex, 1);
    newOrder.splice(index, 0, draggedItem);
    setUserOrder(newOrder);
  };
  
  React.useEffect(() => {
    setUserOrder(sentences.slice().sort(() => Math.random() - 0.5));
  }, [sentences]);

  const isCorrect = submitted && JSON.stringify(userOrder.map(s => s[0])) === JSON.stringify(correctAnswer);

  return (
    <Card className="p-6">
      <p className="text-gray-600 mb-4">{task.instruction}</p>
      <ul className="space-y-2">
        {userOrder.map((sentence, index) => (
          <li
            key={sentence}
            draggable={!submitted}
            onDragStart={(e) => e.dataTransfer.setData('text/plain', sentence)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, index)}
            className={`p-3 rounded border cursor-move transition-colors ${
                submitted ? (sentence[0] === correctAnswer[index] ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300') : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            {sentence}
          </li>
        ))}
      </ul>
      {submitted && (
          <div className={`mt-4 p-3 rounded text-sm font-semibold ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {isCorrect ? 'Correct order!' : `Incorrect. The correct order is: ${correctAnswer.join(', ')}`}
          </div>
      )}
       <div className="mt-6 flex gap-4">
        <Button onClick={() => setSubmitted(true)} disabled={submitted}>Check Order</Button>
        <Button onClick={() => { setSubmitted(false); setUserOrder(sentences.slice().sort(() => Math.random() - 0.5)); }} variant="secondary">Try Again</Button>
      </div>
    </Card>
  );
};

// Sub-component for Sentence Transformation Task
const TransformTask: React.FC<{ task: WritingTask }> = ({ task }) => {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const sentences = task.content as { original: string, rewrite: string }[];

    return (
        <Card className="p-6">
            <p className="text-gray-600 mb-4">{task.instruction}</p>
            {sentences.map((s, index) => {
                 const isCorrect = submitted && answers[index]?.trim().toLowerCase() === s.rewrite.trim().toLowerCase();
                return (
                    <div key={index} className="mb-4 border-t pt-4">
                        <p className="font-semibold">{index + 1}. {s.original}</p>
                        <input
                            type="text"
                            value={answers[index] || ''}
                            onChange={(e) => setAnswers(prev => ({...prev, [index]: e.target.value}))}
                            disabled={submitted}
                            className={`w-full mt-2 p-2 border rounded ${submitted ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`}
                            placeholder="Rewrite the sentence here..."
                        />
                        {submitted && !isCorrect && <p className="text-sm text-green-600 mt-1">Suggested answer: <strong>{s.rewrite}</strong></p>}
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


// Sub-component for Paragraph Writing Task
const ParagraphTask: React.FC<{ task: WritingTask }> = ({ task }) => {
  const [writing, setWriting] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { prompt, guidelines } = task.content;
  const modelAnswer = task.modelAnswer as string;

  const handleGetFeedback = async () => {
    if (!writing.trim()) {
      setError('Please write something before requesting feedback.');
      return;
    }
    setIsLoading(true);
    setError('');
    setFeedback('');

    const feedbackPrompt = `You are an English teacher providing feedback to a B1-level student. The student was asked to write about: "${prompt}". Here is their writing:\n\n"${writing}"\n\nPlease provide constructive feedback on their grammar, vocabulary, and structure. Keep it encouraging and clear. Provide specific examples for improvement from their text. Format the feedback in HTML with paragraphs, bold text for key terms, and unordered lists for suggestions.`;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: feedbackPrompt
      });
      setFeedback(response.text);
    } catch (err) {
      console.error(err);
      setError('Sorry, we couldn\'t get feedback at this time. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h4 className="font-bold text-lg">{task.instruction}</h4>
        <p className="text-gray-600 mt-2">{prompt}</p>
        <div className="mt-4 text-sm bg-indigo-50 p-3 rounded-lg">
            <h5 className="font-semibold mb-2">Guidelines:</h5>
            <ul className="list-disc list-inside space-y-1">
                {guidelines.map((g: string, i: number) => <li key={i}>{g}</li>)}
            </ul>
        </div>
      </Card>

      <textarea
        value={writing}
        onChange={(e) => setWriting(e.target.value)}
        rows={10}
        className="w-full p-4 border rounded-lg focus:ring-primary focus:border-primary"
        placeholder="Write your paragraph here..."
      />
      
      <div className="text-center">
        <Button onClick={handleGetFeedback} disabled={isLoading} size="lg">
          {isLoading ? <Spinner size="sm" /> : 'Get AI Feedback'}
        </Button>
      </div>
      
      {error && <p className="text-red-500 text-center">{error}</p>}

      {feedback && (
        <Card className="p-6">
          <h4 className="text-xl font-bold mb-4">Feedback from your AI Tutor</h4>
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: feedback }} />
        </Card>
      )}
       {modelAnswer && (
        <Card className="p-6">
          <h4 className="text-xl font-bold mb-4">Model Answer</h4>
          <p className="italic text-gray-700">{modelAnswer}</p>
        </Card>
      )}
    </div>
  );
};


export default WritingSection;