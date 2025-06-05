import React from 'react';

interface StatProps {
  count: number | string;
  label: string;
}

const Stat: React.FC<StatProps> = ({ count, label }) => {
  return (
    <div className="flex flex-col items-center">
      <span className="font-semibold">{count}</span>
      <span className="text-sm text-gray-500">{label}</span>
    </div>
  );
};

export default Stat; 