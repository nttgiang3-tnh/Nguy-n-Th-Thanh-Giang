
import React, { useState } from 'react';
// FIX: Changed import to UNIT_DATA to correctly access vocabulary data.
import { NAV_ITEMS, UNITS, UNIT_DATA } from './constants';
import type { NavItem, Unit } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import UnitPage from './components/UnitPage';
import Header from './components/Header';
import SpeakingTutor from './components/SpeakingTutor';
import Flashcard from './components/Flashcard';
import MockTests from './components/MockTests';

const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>(NAV_ITEMS[0]);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
    setSelectedUnit(null); // Deselect unit when changing main nav
  };

  const handleUnitSelect = (unit: Unit) => {
    setSelectedUnit(unit);
    // Set active nav to home to ensure unit page is shown under the main content area
    const homeNavItem = NAV_ITEMS.find(item => item.id === 'home');
    if (homeNavItem) {
      setActiveNav(homeNavItem);
    }
  };
  
  const handleBackToDashboard = () => {
    setSelectedUnit(null);
    setActiveNav(NAV_ITEMS[0]);
  }

  const renderContent = () => {
    if (selectedUnit) {
      return <UnitPage unit={selectedUnit} onBack={handleBackToDashboard} />;
    }
    switch (activeNav.id) {
      case 'flashcards':
        // FIX: Access vocabulary data through the corrected UNIT_DATA structure.
        const firstUnitVocab = UNIT_DATA.vocabulary[UNITS[0].id] || [];
        return (
           <div className="max-w-4xl mx-auto">
             <h2 className="text-3xl font-bold mb-2">Unit 1 Flashcards: {UNITS[0].topic}</h2>
             <p className="text-center mb-6 text-gray-600">Select a unit from the side navigation to see other flashcards.</p>
             {firstUnitVocab.length > 0 ? <Flashcard items={firstUnitVocab} /> : <p>No flashcards for this unit.</p>}
          </div>
        );
       case 'ai-tutor':
         return <SpeakingTutor />;
       case 'mock-tests':
         return <MockTests />;
      case 'home':
      default:
        return <Dashboard units={UNITS} onUnitSelect={handleUnitSelect} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-secondary font-sans text-gray-800">
      <Navigation 
        activeItem={activeNav} 
        onItemClick={handleNavClick} 
        units={UNITS}
        selectedUnit={selectedUnit}
        onUnitClick={handleUnitSelect}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header unit={selectedUnit} onHomeClick={handleBackToDashboard} />
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;