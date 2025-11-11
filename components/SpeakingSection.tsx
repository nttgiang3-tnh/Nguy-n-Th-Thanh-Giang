
import React, { useState } from 'react';
import type { Unit, SpeakingTask } from '../types';
import SpeakingTutor from './SpeakingTutor';
import { UNIT_DATA } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import { MicrophoneIcon, ArrowLeftIcon } from './common/Icon';

interface SpeakingSectionProps {
  unit: Unit;
}

const SpeakingSection: React.FC<SpeakingSectionProps> = ({ unit }) => {
  const [selectedTask, setSelectedTask] = useState<SpeakingTask | null>(null);
  const tasks = UNIT_DATA.speaking[unit.id] || [];

  // If there are no specific tasks for this unit, show the generic tutor.
  if (tasks.length === 0) {
    return (
      <div>
        <p className="mb-4 text-center text-gray-600">Practice your speaking skills for "{unit.topic}" with our AI Tutor.</p>
        <SpeakingTutor />
      </div>
    );
  }

  if (selectedTask) {
    return (
      <div>
        <div className="flex justify-between items-center mb-4">
            <Button onClick={() => setSelectedTask(null)} variant="secondary" size="sm" leftIcon={<ArrowLeftIcon className="h-4 w-4" />}>
              Back to Tasks
            </Button>
            <h2 className="text-2xl font-bold text-right">{selectedTask.title}</h2>
        </div>
        
        <p className="mb-4 text-center text-gray-600">{selectedTask.instruction}</p>

        <Card className="p-4 mb-6 bg-secondary">
          <h4 className="font-semibold text-gray-700 mb-2">Suggested Prompts:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
            {selectedTask.suggestedPrompts.map((prompt, index) => (
              <li key={index}>{prompt}</li>
            ))}
          </ul>
        </Card>

        <SpeakingTutor systemInstruction={selectedTask.systemInstruction} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <h3 className="text-2xl font-bold">Speaking Practice for "{unit.topic}"</h3>
       <p className="text-gray-600">Choose a task to start practicing with the AI Tutor.</p>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {tasks.map(task => (
           <Card key={task.id} className="p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
             <div className="bg-primary text-white rounded-full p-4 mb-4">
               <MicrophoneIcon className="h-8 w-8" />
             </div>
             <h4 className="text-lg font-bold">{task.title}</h4>
             <p className="text-gray-600 mt-2 flex-grow text-sm">{task.instruction}</p>
             <Button onClick={() => setSelectedTask(task)} className="mt-6">
               Start Task
             </Button>
           </Card>
         ))}
       </div>
    </div>
  );
};

export default SpeakingSection;