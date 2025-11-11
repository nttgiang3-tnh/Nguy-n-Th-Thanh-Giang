
import React from 'react';
import { UNIT_DATA } from '../constants';
import type { Unit, VocabularyItem } from '../types';
import Flashcard from './Flashcard';
import Card from './common/Card';
import { VolumeUpIcon } from './common/Icon';
import useTextToSpeech from '../hooks/useTextToSpeech';
import Spinner from './common/Spinner';
import VocabularyQuiz from './VocabularyQuiz';

interface VocabularySectionProps {
  unit: Unit;
}

const WordListItem: React.FC<{ item: VocabularyItem }> = ({ item }) => {
    const { play, isLoading, isPlaying } = useTextToSpeech();
    return (
        <li className="py-4">
            <div className="flex items-center space-x-4">
                <button 
                    onClick={() => play(item.word)} 
                    disabled={isLoading || isPlaying} 
                    className="text-primary hover:text-primary-dark disabled:text-gray-400"
                    aria-label={`Listen to ${item.word}`}
                >
                    {isLoading ? <Spinner size="sm" /> : <VolumeUpIcon />}
                </button>
                <div>
                    <p className="font-bold text-lg">{item.word} <span className="text-base font-normal text-gray-500 ml-2">{item.partOfSpeech}</span></p>
                    <p className="text-gray-500">{item.pronunciation}</p>
                </div>
            </div>
            <p className="mt-2 pl-10">{item.definition}</p>
            <p className="mt-1 pl-10 text-gray-600 italic">"{item.example}"</p>
        </li>
    );
};

const VocabularySection: React.FC<VocabularySectionProps> = ({ unit }) => {
  const vocabulary = UNIT_DATA.vocabulary[unit.id] || [];

  if (vocabulary.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Vocabulary</h3>
        <p>No vocabulary available for this unit yet.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-4">Flashcards</h3>
        <Flashcard items={vocabulary} />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-4">Word List</h3>
        <Card className="p-4">
          <ul className="divide-y divide-gray-200">
            {vocabulary.map((item, index) => (
              <WordListItem key={index} item={item} />
            ))}
          </ul>
        </Card>
      </div>
      <div>
          <h3 className="text-2xl font-bold mb-4">Vocabulary Quiz</h3>
          <VocabularyQuiz vocabulary={vocabulary} />
      </div>
    </div>
  );
};

export default VocabularySection;