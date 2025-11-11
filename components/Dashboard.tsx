
import React from 'react';
import type { Unit } from '../types';
import Card from './common/Card';

interface DashboardProps {
  units: Unit[];
  onUnitSelect: (unit: Unit) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ units, onUnitSelect }) => {
  return (
    <div className="space-y-8">
      <div className="relative bg-primary text-white rounded-xl p-8 overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold">Welcome Back!</h2>
          <p className="mt-2 text-indigo-200 max-w-lg">
            Ready to master English? Continue your journey with the Global Success curriculum. Pick a unit to get started.
          </p>
        </div>
        <img src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg" alt="Illustration" className="absolute -bottom-8 -right-8 w-48 h-48 opacity-10" />
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Explore Units</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {units.map((unit) => (
            <Card key={unit.id} onClick={() => onUnitSelect(unit)}>
              <img
                src={unit.bannerUrl.replace('/1200/300', '/600/400')}
                alt={unit.topic}
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-primary">{unit.title.toUpperCase()}</p>
                <h4 className="text-lg font-bold mt-1">{unit.topic}</h4>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
