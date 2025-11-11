import React, { useState, useEffect, useRef } from 'react';
import type { VocabularyItem } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { ArrowLeftIcon, ArrowRightIcon, VolumeUpIcon } from './common/Icon';
import useTextToSpeech from '../hooks/useTextToSpeech';
import Spinner from './common/Spinner';

interface FlashcardProps {
  items: VocabularyItem[];
}

const Flashcard: React.FC<FlashcardProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const { play: playTTS, isLoading: isTTSLoading, isPlaying: isTTSPlaying } = useTextToSpeech();
  
  const [isUrlAudioPlaying, setIsUrlAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentItem = items[currentIndex];

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [items]);
  
  // Effect to set up the audio element when the card changes
  useEffect(() => {
    if (currentItem?.audioUrl) {
      const audio = new Audio(currentItem.audioUrl);
      audio.onplay = () => setIsUrlAudioPlaying(true);
      audio.onpause = () => setIsUrlAudioPlaying(false);
      audio.onended = () => setIsUrlAudioPlaying(false);
      audioRef.current = audio;

      return () => {
        audio.pause();
        audioRef.current = null;
      };
    } else {
        audioRef.current = null;
    }
  }, [currentItem]);


  if (items.length === 0) {
    return <p>No flashcards available.</p>;
  }

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 150); 
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    }, 150);
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
        audioRef.current.play().catch(err => console.error("Audio play failed:", err));
    } else {
        playTTS(currentItem.word);
    }
  };

  const isLoading = isTTSLoading;
  const isPlaying = isTTSPlaying || isUrlAudioPlaying;

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-lg h-80 perspective-1000 group">
        <Card
          className={`relative w-full h-full transition-transform duration-500 ease-in-out transform-style-preserve-3d group-hover:scale-105 shadow-xl ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full backface-hidden flex flex-col items-center justify-center p-6 text-center">
            {currentItem.imageUrl && (
              <img src={currentItem.imageUrl} alt={currentItem.word} className="w-full h-32 object-cover mb-4 rounded-lg shadow-md border border-gray-100" />
            )}
            <div className="flex items-center gap-4">
              <h2 className="text-4xl font-bold tracking-tight">{currentItem.word}</h2>
              <button
                onClick={handlePlayAudio}
                disabled={isLoading || isPlaying}
                className="text-primary hover:text-primary-dark disabled:text-gray-400 p-2 rounded-full hover:bg-secondary transition-colors"
                aria-label={`Listen to ${currentItem.word}`}
              >
                {isLoading ? <Spinner size="sm" /> : <VolumeUpIcon className={`h-8 w-8 transition-transform ${isPlaying ? 'scale-110 text-primary-dark' : ''}`} />}
              </button>
            </div>
            <p className="text-gray-500 mt-2 text-lg">{currentItem.pronunciation}</p>
          </div>
          {/* Back of card */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 flex flex-col items-center justify-center p-6 text-center bg-indigo-50 rounded-xl border-4 border-white">
            <p className="text-lg font-semibold text-primary">{currentItem.partOfSpeech}</p>
            <p className="text-2xl mt-2 font-medium">{currentItem.definition}</p>
            <p className="text-md text-gray-600 italic mt-4 max-w-xs">"{currentItem.example}"</p>
          </div>
        </Card>
      </div>
      <div className="flex items-center justify-between w-full max-w-lg mt-8">
        <Button onClick={handlePrev} leftIcon={<ArrowLeftIcon />} variant="secondary" size="lg">
          Prev
        </Button>
        <p className="text-gray-600 font-medium text-lg">
          {currentIndex + 1} / {items.length}
        </p>
        <Button onClick={handleNext} rightIcon={<ArrowRightIcon />} variant="secondary" size="lg">
          Next
        </Button>
      </div>
    </div>
  );
};

export default Flashcard;