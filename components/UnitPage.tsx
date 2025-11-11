
import React, { useState } from 'react';
import type { Unit } from '../types';
import { ArrowLeftIcon } from './common/Icon';
import Button from './common/Button';

interface UnitPageProps {
  unit: Unit;
  onBack: () => void;
}

const UnitPage: React.FC<UnitPageProps> = ({ unit, onBack }) => {
  const [activeSectionId, setActiveSectionId] = useState(unit.sections[0]?.id || null);

  const activeSection = unit.sections.find(s => s.id === activeSectionId);
  const ActiveComponent = activeSection?.component;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <Button onClick={onBack} variant="secondary" size="sm" leftIcon={<ArrowLeftIcon className="h-4 w-4" />}>
                Back to Dashboard
            </Button>
            <h2 className="text-3xl font-bold mt-2">{unit.title}: {unit.topic}</h2>
        </div>
      </div>

      <div className="flex border-b border-gray-200 overflow-x-auto">
        {unit.sections.map(section => (
          <button
            key={section.id}
            onClick={() => setActiveSectionId(section.id)}
            className={`flex-shrink-0 px-4 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none ${
              activeSectionId === section.id
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {ActiveComponent ? <ActiveComponent unit={unit} /> : <p>Select a section to begin.</p>}
      </div>
    </div>
  );
};

export default UnitPage;
