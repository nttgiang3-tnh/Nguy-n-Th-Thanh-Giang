import React, { useState, useRef, useEffect } from 'react';
import useLiveTutor from '../hooks/useLiveTutor';
import type { TranscriptEntry } from '../types';
import Button from './common/Button';
import { MicrophoneIcon, StopIcon } from './common/Icon';
import Spinner from './common/Spinner';

interface SpeakingTutorProps {
    systemInstruction?: string;
}

const SpeakingTutor: React.FC<SpeakingTutorProps> = ({ systemInstruction }) => {
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const { isSessionActive, isInitializing, error, startSession, endSession } = useLiveTutor({
    onTranscriptUpdate: (entry) => {
      setTranscript(prev => {
        const lastEntry = prev[prev.length - 1];
        if (lastEntry && lastEntry.source === entry.source && !lastEntry.isFinal) {
          const newTranscript = [...prev];
          newTranscript[prev.length - 1] = entry;
          return newTranscript;
        }
        return [...prev, entry];
      });
    },
    systemInstruction,
  });

  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  const handleToggleSession = () => {
    if (isSessionActive) {
      endSession();
    } else {
      setTranscript([]); // Clear transcript on new session
      startSession();
    }
  };

  const renderTranscript = () => {
    if (transcript.length === 0 && !isSessionActive && !isInitializing) {
        return (
            <div className="text-center text-gray-500">
                <p>Click the microphone to start a conversation with your AI Tutor.</p>
                <p className="text-sm mt-2">Example: "Let's talk about family life."</p>
            </div>
        )
    }

    return transcript.map((entry, index) => (
      <div key={index} className={`flex items-start my-3 ${entry.source === 'user' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-prose p-3 rounded-lg ${entry.source === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-800'}`}>
          <p className={!entry.isFinal ? 'opacity-70 italic' : ''}>{entry.text}</p>
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto flex flex-col" style={{height: '60vh'}}>
      <h3 className="text-xl font-bold text-center mb-4">AI Speaking Practice</h3>
      
      <div ref={transcriptEndRef} className="flex-grow bg-secondary rounded-lg p-4 overflow-y-auto mb-4 min-h-[200px] flex flex-col justify-end">
        {renderTranscript()}
      </div>

      <div className="flex flex-col items-center">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        
        <Button
          onClick={handleToggleSession}
          disabled={isInitializing}
          size="lg"
          variant={isSessionActive ? 'danger' : 'primary'}
          className="rounded-full w-20 h-20 shadow-xl"
        >
          {isInitializing ? (
            <Spinner />
          ) : isSessionActive ? (
            <StopIcon className="h-8 w-8" />
          ) : (
            <MicrophoneIcon className="h-8 w-8" />
          )}
        </Button>
        <p className="text-sm text-gray-500 mt-3">
            {isInitializing ? "Initializing..." : isSessionActive ? "Session active. Tap to stop." : "Tap to start speaking."}
        </p>
      </div>
    </div>
  );
};

export default SpeakingTutor;