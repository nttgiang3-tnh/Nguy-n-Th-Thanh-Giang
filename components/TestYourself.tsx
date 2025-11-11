import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Unit, TestYourselfData, TestQuestion } from '../types';
import { TEST_YOURSELF_DATA } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import Spinner from './common/Spinner';
import { VolumeUpIcon, RefreshIcon } from './common/Icon';
import useTextToSpeech from '../hooks/useTextToSpeech';

interface TestYourselfProps {
  unit: Unit;
}

const TestYourself: React.FC<TestYourselfProps> = ({ unit }) => {
    const testData = TEST_YOURSELF_DATA[unit.id];
    const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
    const [isFinished, setIsFinished] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [isFeedbackLoading, setIsFeedbackLoading] = useState(false);
    const { play, isLoading: isAudioLoading, isPlaying: isAudioPlaying } = useTextToSpeech();

    if (!testData) {
        return (
            <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Test Yourself</h3>
                <p>No test available for this unit yet.</p>
            </Card>
        );
    }
    
    const handleAnswerChange = (id: string, value: string) => {
        setUserAnswers(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = () => {
        if (window.confirm('Are you sure you want to submit your answers?')) {
            setIsFinished(true);
            window.scrollTo(0, 0);
        }
    };
    
    const handleReset = () => {
        setIsFinished(false);
        setUserAnswers({});
        setFeedback('');
    };

    const getWritingFeedback = useCallback(async () => {
        const writingAnswer = userAnswers['t-w-final'];
        if (!writingAnswer) return;
        setIsFeedbackLoading(true);
        setFeedback('');
        
        const writingQuestion = testData.writing.find(q => q.type === 'WRITE');
        if (!writingQuestion) return;

        const prompt = `A B1-level student wrote this paragraph about "${writingQuestion.question}". Please provide simple, encouraging feedback on their grammar and vocabulary.\n\nStudent's writing:\n"${writingAnswer}"`;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
            setFeedback(response.text);
        } catch (e) {
            console.error(e);
            setFeedback("<p>Sorry, couldn't get feedback right now.</p>");
        } finally {
            setIsFeedbackLoading(false);
        }
    }, [userAnswers, testData.writing]);

    const renderQuestionContent = (q: TestQuestion) => {
        const userAnswer = userAnswers[q.id];
        const isCorrect = isFinished && userAnswer?.trim().toLowerCase() === q.correctAnswer?.trim().toLowerCase();

        switch (q.type) {
            case 'MCQ':
                return (
                    <div className="flex flex-col space-y-2 mt-2">
                        {q.options?.map(opt => {
                             const isSelected = userAnswer === opt;
                             return (
                                 <label key={opt} className={`flex items-center space-x-2 p-2 rounded cursor-pointer transition-colors ${
                                     isFinished ? (opt === q.correctAnswer ? 'bg-green-100 ring-1 ring-green-400' : (isSelected ? 'bg-red-100' : 'bg-gray-50')) :
                                     (isSelected ? 'bg-indigo-100' : 'bg-gray-50 hover:bg-gray-100')
                                 }`}>
                                     <input type="radio" name={q.id} value={opt} checked={isSelected} onChange={(e) => handleAnswerChange(q.id, e.target.value)} disabled={isFinished} className="form-radio text-primary" />
                                     <span>{opt}</span>
                                 </label>
                             );
                        })}
                    </div>
                );

            case 'TF':
                return (
                    <div>
                        <div className="flex gap-4 mt-2">
                            {['True', 'False'].map(option => {
                                const isSelected = userAnswer === option;
                                const isCorrectAnswer = option === q.correctAnswer;
                                return (
                                    <label key={option} className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium transition-colors ${
                                        isFinished 
                                            ? (isCorrectAnswer ? 'bg-green-500 text-white' : (isSelected ? 'bg-red-500 text-white' : 'bg-gray-200')) 
                                            : (isSelected ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300')
                                    }`}>
                                        <input 
                                            type="radio" 
                                            name={q.id} 
                                            value={option} 
                                            checked={isSelected} 
                                            onChange={e => handleAnswerChange(q.id, e.target.value)} 
                                            className="sr-only" 
                                            disabled={isFinished} 
                                        />
                                        {option}
                                    </label>
                                );
                            })}
                        </div>
                        {isFinished && !isCorrect && (
                            <p className="text-sm text-green-700 mt-2">
                                ✅ Correct answer: <span className="font-bold">{q.correctAnswer}</span>
                            </p>
                        )}
                    </div>
                );

            case 'REWRITE':
            case 'COMPLETE':
                return (
                    <>
                        <input type="text" value={userAnswer || ''} onChange={e => handleAnswerChange(q.id, e.target.value)} disabled={isFinished}
                         className={`w-full mt-2 p-2 border rounded ${isFinished ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'}`}
                        />
                        {isFinished && !isCorrect && <p className="text-sm text-green-600 mt-1">Correct answer: <strong>{q.correctAnswer}</strong></p>}
                    </>
                );

            case 'WRITE':
                 return (
                     <>
                        <textarea rows={6} value={userAnswers['t-w-final'] || ''} onChange={e => handleAnswerChange('t-w-final', e.target.value)} disabled={isFinished} className="w-full mt-2 p-2 border border-gray-300 rounded"/>
                        {isFinished && (
                            <div className="mt-2">
                                <Button onClick={getWritingFeedback} disabled={isFeedbackLoading} size="sm">
                                    {isFeedbackLoading ? <Spinner size="sm"/> : 'Get AI Feedback'}
                                </Button>
                                {feedback && <div className="p-4 bg-indigo-50 rounded-lg mt-2 text-sm prose" dangerouslySetInnerHTML={{ __html: feedback }}/>}
                            </div>
                        )}
                     </>
                 );
            
            default:
                return null;
        }
    };
    
    const renderQuestion = (q: TestQuestion, index: number) => {
        return (
            <div key={q.id} className="py-4 border-b">
                <p className="font-semibold">{index + 1}. {q.question}</p>
                {renderQuestionContent(q)}
            </div>
        );
    };

    return (
        <Card className="p-4 sm:p-6 lg:p-8 space-y-8">
            <h2 className="text-3xl font-bold text-center">Test Yourself: {unit.topic}</h2>
            
            <div>
                <h3 className="text-2xl font-bold border-b pb-2 mb-2">Part 1: Vocabulary</h3>
                {testData.vocabulary.map((q, i) => renderQuestion(q, i))}
            </div>

            <div>
                <h3 className="text-2xl font-bold border-b pb-2 mb-2">Part 2: Grammar</h3>
                {testData.grammar.map((q, i) => renderQuestion(q, i + testData.vocabulary.length))}
            </div>

            <div>
                <h3 className="text-2xl font-bold border-b pb-2 mb-2">Part 3: Listening</h3>
                <Button onClick={() => play(testData.listening.transcript)} leftIcon={isAudioLoading ? <Spinner size="sm" /> : <VolumeUpIcon />} disabled={isAudioLoading || isAudioPlaying}>
                    {isAudioLoading ? 'Loading...' : isAudioPlaying ? 'Playing...' : 'Play Audio'}
                </Button>
                {testData.listening.questions.map((q, i) => renderQuestion(q, i + testData.vocabulary.length + testData.grammar.length))}
            </div>

             <div>
                <h3 className="text-2xl font-bold border-b pb-2 mb-2">Part 4: Writing</h3>
                {testData.writing.map((q, i) => renderQuestion(q, i + testData.vocabulary.length + testData.grammar.length + testData.listening.questions.length))}
            </div>

            <div className="text-center py-6">
                {!isFinished ? (
                    <Button onClick={handleSubmit} size="lg">Submit Test</Button>
                ) : (
                   <div className="flex flex-col items-center gap-4">
                        <p className="font-bold text-lg p-4 bg-yellow-100 text-yellow-800 rounded-lg">{testData.closingMessage}</p>
                        <Button onClick={handleReset} size="lg" variant="secondary" leftIcon={<RefreshIcon/>}>
                            Take Test Again
                        </Button>
                   </div>
                )}
            </div>
        </Card>
    );
};

export default TestYourself;