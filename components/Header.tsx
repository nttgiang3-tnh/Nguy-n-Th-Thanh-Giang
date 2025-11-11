
import React from 'react';
import type { Unit } from '../types';
import { HomeIcon } from './common/Icon';

interface HeaderProps {
  unit: Unit | null;
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ unit, onHomeClick }) => {
  return (
    <header className="flex-shrink-0 bg-white shadow-sm p-4 flex items-center justify-between z-10">
        <div className="flex items-center">
            <button onClick={onHomeClick} className="text-gray-500 hover:text-primary mr-4 md:hidden">
                <HomeIcon/>
            </button>
            <div>
                <h1 className="text-xl font-bold text-gray-800">
                {unit ? `${unit.title}: ${unit.topic}` : 'Smart English Companion'}
                </h1>
                {unit && <p className="text-sm text-gray-500">Grade 10 - Global Success</p>}
            </div>
        </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img
            className="h-10 w-10 rounded-full"
            src="https://picsum.photos/seed/avatar/100/100"
            alt="User Avatar"
          />
          <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white"></span>
        </div>
      </div>
    </header>
  );
};

export default Header;
