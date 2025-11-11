import React, { useState } from 'react';
import { MOCK_TESTS_DATA } from '../constants';
import type { MockTest } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { VolumeUpIcon, ArrowLeftIcon, RefreshIcon } from './common/Icon';
import useTextToSpeech from '../hooks/useTextToSpeech';
import Spinner from './common/Spinner';

const MockTests: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState<MockTest | null>(null);

  if (selectedTest) {
    return <TestRunner test={selectedTest} onBack={() => setSelectedTest(null)} />;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Midterm Mock Tests</h2>
      <p className="text-gray-600">Select a mock test to begin your practice for the end-of-term exam.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_TESTS_DATA.map(test => (
          <Card key={test.id} onClick={() => setSelectedTest(test)} className="p-6 text-center">
            <h3 className="text-lg font-bold text-primary">{test.title}</h3>
            <p className="text-sm text-gray-500 mt-2">A full 35-question test covering Units 1-5.</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

const TestRunner: React.FC<{ test: MockTest; onBack: () => void; }> = ({ test, onBack }) => {
    const [isFinished, setIsFinished] = useState(false);
    const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
    const { play, isLoading, isPlaying } = useTextToSpeech();

    const handleAnswerChange = (id: string, value: string) => {
        setUserAnswers(prev => ({...prev, [id]: value}));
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
    }

    const checkAnswer = (userAnswer: string, correctAnswer: string) => {
        return userAnswer?.trim().toLowerCase() === correctAnswer?.trim().toLowerCase();
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Button onClick={onBack} variant="secondary" size="sm" leftIcon={<ArrowLeftIcon className="h-4 w-4" />}>
                    Back to Tests
                </Button>
            </div>
            <h2 className="text-3xl font-bold text-center">{test.title}</h2>
            
            {/* Listening Section */}
            <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">🧭 {test.listening.title}</h3>
                <Button onClick={() => play(test.listening.transcript)} leftIcon={isLoading ? <Spinner size="sm"/> : <VolumeUpIcon/>} disabled={isLoading || isPlaying}>
                   {isLoading ? 'Loading Audio...' : isPlaying ? 'Playing...' : 'Play Listening Audio'}
                </Button>
                
                <div className="mt-6">
                    <h4 className="font-semibold">Part 1: Listen and decide if the statements are True (T) or False (F).</h4>
                    {test.listening.part1.questions.map((q, i) => (
                        <div key={q.id} className="flex items-center gap-4 my-3">
                            <span className="font-medium">{i + 1}. {q.statement}</span>
                            <div className="flex gap-2">
                                {['True', 'False'].map(option => {
                                    const isCorrect = isFinished && checkAnswer(userAnswers[q.id], test.answerKey.listening.part1[i]) && userAnswers[q.id] === option;
                                    const isIncorrect = isFinished && !checkAnswer(userAnswers[q.id], test.answerKey.listening.part1[i]) && userAnswers[q.id] === option;
                                    const isActualAnswer = isFinished && option === test.answerKey.listening.part1[i];
                                    return (
                                        <label key={option} className={`px-3 py-1 rounded-md cursor-pointer text-sm ${
                                            isCorrect ? 'bg-green-500 text-white' : 
                                            isIncorrect ? 'bg-red-500 text-white' : 
                                            isActualAnswer ? 'bg-green-200 ring-2 ring-green-500' : 
                                            userAnswers[q.id] === option ? 'bg-primary text-white' : 'bg-gray-200'
                                        }`}>
                                            <input type="radio" name={q.id} value={option} checked={userAnswers[q.id] === option} onChange={(e) => handleAnswerChange(q.id, e.target.value)} className="sr-only" disabled={isFinished}/>
                                            {option}
                                        </label>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
                 <div className="mt-6">
                    <h4 className="font-semibold">Part 2: Listen and fill in each blank with NO MORE THAN TWO WORDS.</h4>
                     {Array.from({ length: test.listening.part2.blanks }).map((_, i) => (
                         <div key={`lgap${i}`} className="flex items-center gap-2 my-2">
                             <label className="font-medium">{5 + i}.</label>
                             <input type="text" value={userAnswers[`l2q${5+i}`] || ''} onChange={e => handleAnswerChange(`l2q${5+i}`, e.target.value)} disabled={isFinished}
                                 className={`w-full p-2 border rounded-md ${isFinished ? (checkAnswer(userAnswers[`l2q${5+i}`], test.answerKey.listening.part2[i]) ? 'border-green-500' : 'border-red-500') : 'border-gray-300'}`}
                             />
                              {isFinished && !checkAnswer(userAnswers[`l2q${5+i}`], test.answerKey.listening.part2[i]) && <span className="text-green-600 text-sm">Correct: <strong>{test.answerKey.listening.part2[i]}</strong></span>}
                         </div>
                     ))}
                </div>
            </Card>

            {/* Use of English & Reading */}
            <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">📖 II. USE OF ENGLISH & READING (6.0 points)</h3>
                {[test.cloze1, test.cloze2].map((cloze, clozeIndex) => {
                    const passageParts = cloze.passage.split(/(\(\d+\) ______)/g);
                    
                    return (
                        <div key={cloze.id} className="my-6 border-t pt-6">
                            <h4 className="font-semibold mb-2">
                                {`Read the following passage and mark the letter A, B, C, or D to indicate the correct word or phrase that best fits each of the numbered blanks from ${clozeIndex === 0 ? 9 : 15} to ${clozeIndex === 0 ? 14 : 20}.`}
                            </h4>
                            <div className="my-4 leading-loose bg-secondary p-4 rounded-lg text-gray-800">
                                {passageParts.map((part, index) => {
                                    const match = part.match(/\((\d+)\) ______/);
                                    if (match) {
                                        const questionNum = match[1];
                                        const qId = `c${clozeIndex + 1}q${questionNum}`;
                                        const options = cloze.options[questionNum];
                                        const correctOptLetter = test.answerKey.useOfEnglish[clozeIndex === 0 ? 'cloze1' : 'cloze2'][Object.keys(cloze.options).indexOf(questionNum)];

                                        let selectClassName = 'inline-block mx-1 py-1 px-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary bg-white transition-colors duration-200';
                                        if (isFinished) {
                                            if (checkAnswer(userAnswers[qId], correctOptLetter)) {
                                                selectClassName += ' bg-green-100 border-green-500 text-green-800';
                                            } else {
                                                selectClassName += ' bg-red-100 border-red-500 text-red-800';
                                            }
                                        }

                                        const correctAnswerText = options.find(o => o.startsWith(correctOptLetter))?.split('. ')[1];

                                        return (
                                            <React.Fragment key={index}>
                                                <strong>({questionNum})</strong>
                                                <select
                                                    value={userAnswers[qId] || ''}
                                                    onChange={(e) => handleAnswerChange(qId, e.target.value)}
                                                    disabled={isFinished}
                                                    className={selectClassName}
                                                >
                                                    <option value="" disabled>---</option>
                                                    {options.map(opt => {
                                                        const [letter, text] = opt.split('. ');
                                                        return <option key={letter} value={letter}>{text}</option>
                                                    })}
                                                </select>
                                                {isFinished && !checkAnswer(userAnswers[qId], correctOptLetter) &&
                                                    <span className="text-green-600 text-sm font-bold"> ({correctAnswerText})</span>
                                                }
                                            </React.Fragment>
                                        );
                                    }
                                    return <span key={index}>{part}</span>;
                                })}
                            </div>
                        </div>
                    );
                })}
                <div className="my-6">
                    {test.sentenceArrangement.map((sa, i) => (
                        <div key={sa.id} className="my-2">
                             <p className="font-medium">{21 + i}. Reorder the sentences to make a meaningful conversation/paragraph.</p>
                             <div className="pl-4 mt-2 space-y-1 text-gray-600">
                                {sa.sentences.map(s => <p key={s}>{s}</p>)}
                             </div>
                             <input type="text" placeholder="Your order, e.g., D-A-C-B" value={userAnswers[sa.id] || ''} onChange={e => handleAnswerChange(sa.id, e.target.value.toUpperCase())} disabled={isFinished}
                              className={`w-full p-2 border rounded-md mt-1 ${isFinished ? (checkAnswer(userAnswers[sa.id]?.replace(/-/g, ''), test.answerKey.useOfEnglish.arrangement[i].replace(/-/g, '')) ? 'border-green-500' : 'border-red-500') : 'border-gray-300'}`}
                             />
                              {isFinished && !checkAnswer(userAnswers[sa.id]?.replace(/-/g, ''), test.answerKey.useOfEnglish.arrangement[i].replace(/-/g, '')) && <span className="text-green-600 text-sm">Correct: <strong>{test.answerKey.useOfEnglish.arrangement[i]}</strong></span>}
                        </div>
                    ))}
                </div>
                 <div className="my-6">
                    <div className="p-4 bg-secondary rounded-lg mb-4 prose prose-sm max-w-none"><p>{test.reading.passage}</p></div>
                    {test.reading.questions.map((q, i) => (
                        <div key={q.id} className="my-3">
                            <p className="font-medium">{25 + i}. {q.question}</p>
                            <div className="flex flex-col space-y-2 mt-2 ml-4">
                            {q.options.map(opt => {
                                 const correctOpt = test.answerKey.reading[i];
                                 const isCorrect = isFinished && checkAnswer(userAnswers[q.id], correctOpt) && userAnswers[q.id] === opt.substring(0,1);
                                 const isIncorrect = isFinished && !checkAnswer(userAnswers[q.id], correctOpt) && userAnswers[q.id] === opt.substring(0,1);
                                 const isActualAnswer = isFinished && opt.substring(0,1) === correctOpt;
                                return (
                                <label key={opt} className={`block text-sm p-2 rounded cursor-pointer ${
                                     isCorrect ? 'bg-green-500 text-white' :
                                     isIncorrect ? 'bg-red-500 text-white' :
                                     isActualAnswer ? 'bg-green-200 ring-2 ring-green-500' :
                                     userAnswers[q.id] === opt.substring(0,1) ? 'bg-primary/20' : 'bg-white hover:bg-gray-50'
                                }`}>
                                    <input type="radio" name={q.id} value={opt.substring(0,1)} onChange={e => handleAnswerChange(q.id, e.target.value)} disabled={isFinished} className="mr-2"/>
                                    {opt}
                                </label>
                            )})}
                            </div>
                        </div>
                    ))}
                 </div>
            </Card>

            {/* Writing Section */}
            <Card className="p-6">
                 <h3 className="text-xl font-bold mb-4">✍️ III. WRITING (2.0 points)</h3>
                 <div className="my-4">
                     <h4 className="font-semibold">Part 1: Rewrite the sentences.</h4>
                     {test.writingPart1.map((w, i) => (
                         <div key={w.id} className="my-3">
                             <p className="font-medium">{33 + i}. {w.prompt}</p>
                             <input type="text" value={userAnswers[w.id] || ''} onChange={e => handleAnswerChange(w.id, e.target.value)} disabled={isFinished}
                              className={`w-full p-2 border rounded-md mt-1 ${isFinished ? (checkAnswer(userAnswers[w.id], test.answerKey.writing.part1[i]) ? 'border-green-500' : 'border-red-500') : 'border-gray-300'}`}
                             />
                              {isFinished && !checkAnswer(userAnswers[w.id], test.answerKey.writing.part1[i]) && <span className="text-green-600 text-sm">Suggested answer: <strong>{test.answerKey.writing.part1[i]}</strong></span>}
                         </div>
                     ))}
                 </div>
                 <div className="my-4">
                     <h4 className="font-semibold">Part 2: Write a paragraph.</h4>
                     <p className="font-medium my-2">35. {test.writingPart2.prompt}</p>
                     <textarea rows={8} value={userAnswers['writing_p'] || ''} onChange={e => handleAnswerChange('writing_p', e.target.value)} disabled={isFinished} className="w-full p-2 border border-gray-300 rounded-md"/>
                     {isFinished && (
                        <div className="p-4 bg-indigo-50 rounded-lg mt-2 text-sm">
                            <h5 className="font-bold text-primary">Model Answer:</h5>
                            <p className="italic mt-1">{test.answerKey.writing.part2}</p>
                        </div>
                     )}
                 </div>
            </Card>

            <div className="text-center py-6">
                {!isFinished ? (
                    <Button onClick={handleSubmit} size="lg">Submit Test</Button>
                ) : (
                    <Button onClick={handleReset} size="lg" variant="secondary" leftIcon={<RefreshIcon/>}>Take Test Again</Button>
                )}
            </div>
        </div>
    );
};

export default MockTests;
