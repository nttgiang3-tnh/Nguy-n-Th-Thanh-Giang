
import React, { useState } from 'react';
import type { NavItem, Unit } from '../types';
import { NAV_ITEMS } from '../constants';
import { BookOpenIcon, ChevronDownIcon } from './common/Icon';

interface NavigationProps {
  activeItem: NavItem;
  onItemClick: (item: NavItem) => void;
  units: Unit[];
  selectedUnit: Unit | null;
  onUnitClick: (unit: Unit) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeItem, onItemClick, units, selectedUnit, onUnitClick }) => {
  const [isUnitsExpanded, setIsUnitsExpanded] = useState(true);

  return (
    <nav className="hidden md:flex flex-col w-64 bg-white shadow-lg flex-shrink-0">
      <div className="flex items-center justify-center h-20 shadow-sm">
        <div className="text-2xl font-bold text-primary flex items-center">
            <BookOpenIcon className="h-8 w-8 mr-2"/>
            <span>Smart English</span>
        </div>
      </div>
      <ul className="flex flex-col py-4 space-y-1 flex-grow">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="px-5">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onItemClick(item);
              }}
              className={`flex flex-row items-center h-12 transform hover:translate-x-2 transition-transform ease-in duration-200  hover:text-primary-dark ${
                activeItem.id === item.id ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <span className="inline-flex items-center justify-center h-12 w-12 text-lg">
                {item.icon}
              </span>
              <span className="text-sm font-medium">{item.label}</span>
            </a>
          </li>
        ))}
         <li className="px-5">
            <button
              onClick={() => setIsUnitsExpanded(!isUnitsExpanded)}
              className="flex flex-row items-center h-12 w-full text-left text-gray-500 hover:text-primary-dark focus:outline-none"
            >
              <span className="inline-flex items-center justify-center h-12 w-12 text-lg">
                 <BookOpenIcon />
              </span>
              <span className="text-sm font-medium">Units</span>
              <ChevronDownIcon className={`w-4 h-4 ml-auto transition-transform ${isUnitsExpanded ? 'rotate-180' : ''}`}/>
            </button>
            {isUnitsExpanded && (
                 <ul className="pl-12 mt-2 space-y-2 text-sm">
                    {units.map(unit => (
                         <li key={unit.id}>
                            <a href="#" onClick={(e) => { e.preventDefault(); onUnitClick(unit)}} className={`block hover:text-primary ${selectedUnit?.id === unit.id ? 'text-primary font-semibold' : 'text-gray-600'}`}>
                                {unit.title}: {unit.topic}
                            </a>
                         </li>
                    ))}
                 </ul>
            )}
         </li>
      </ul>
    </nav>
  );
};

export default Navigation;
