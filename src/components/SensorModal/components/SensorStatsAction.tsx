import React from 'react';
import type { SensorData } from '../../../types/sensor.types';

export default function SensorStatsAction({
  filtered,
  setSelected,
  showSelectedOnly,
  totalSelected,
  setShowSelectedOnly,
}: {
  filtered: SensorData[];
  setSelected: (value: React.SetStateAction<Set<string>>) => void;
  showSelectedOnly: boolean;
  totalSelected: number;
  setShowSelectedOnly: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const selectAll = () => {
    setSelected(new Set(filtered.map((s) => s.sensorId)));
  };

  const clearAll = () => {
    setSelected(new Set());
  };
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-gray-200">
      <div className="flex items-center gap-6">
        <div>
          <span className="text-sm text-gray-600">
            {showSelectedOnly ? 'Selected Sensors' : 'Total Sensors'}
          </span>
          <p className="text-lg font-bold text-gray-900">{filtered.length}</p>
        </div>
        {!showSelectedOnly && (
          <>
            <div className="h-8 w-px bg-gray-300"></div>
            <div>
              <span className="text-sm text-gray-600">Selected</span>
              <p className="text-lg font-bold text-[#008029] ">
                {totalSelected}
              </p>
            </div>
          </>
        )}
      </div>
      <div className="flex gap-2 items-end flex-wrap">
        {totalSelected > 0 ? (
          <button
            onClick={() => setShowSelectedOnly(!showSelectedOnly)}
            className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
              showSelectedOnly
                ? 'bg-[#008029] text-white'
                : 'bg-green-100 text-[#008029]'
            }`}
          >
            {!showSelectedOnly ? (
              <span className="flex items-center gap-2">
                View Selected ({totalSelected})
              </span>
            ) : (
              <span className="flex items-center gap-2">Show All</span>
            )}
          </button>
        ) : null}
        {!showSelectedOnly ? (
          <>
            <button
              onClick={selectAll}
              className="px-4 py-2.5 bg-[#008029] text-white rounded-lg hover:bg-[#006620] font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Select All
            </button>
            <button
              onClick={clearAll}
              disabled={totalSelected === 0}
              className="px-4 py-2.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear All
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
