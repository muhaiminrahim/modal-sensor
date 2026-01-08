import { useState } from 'react';
import type { SensorData } from '../../../types/sensor.types';

export default function SensorList({
  filtered,
  selected,
  toggle,
}: {
  filtered: SensorData[];
  selected: Set<string>;
  toggle: (sensorId: string) => void;
}) {
  const [scroll, setScroll] = useState(0);

  const ITEM_HEIGHT = 90;
  const VISIBLE = 6;
  const start = Math.floor(scroll / ITEM_HEIGHT);
  const end = Math.min(start + VISIBLE + 2, filtered.length);
  const visible = filtered.slice(start, end);
  return (
    <div className="flex-1 flex flex-col min-h-0" style={{ minHeight: 0 }}>
      <div
        onScroll={(e) => setScroll(e.currentTarget.scrollTop)}
        className="border border-gray-200 rounded-xl overflow-y-scroll flex-1"
      >
        <div
          style={{
            height: `${filtered.length * ITEM_HEIGHT}px`,
            position: 'relative',
          }}
        >
          <div
            style={{
              transform: `translateY(${start * ITEM_HEIGHT}px)`,
            }}
          >
            {visible.map((s) => {
              const isSelected = selected.has(s.sensorId);
              return (
                <div
                  key={s.sensorId}
                  onClick={() => toggle(s.sensorId)}
                  className={`px-5 py-4 border-b border-gray-100 cursor-pointer transition-all flex justify-between items-center group ${
                    isSelected
                      ? 'bg-green-50 border-l-4 border-l-[#008029]'
                      : 'hover:bg-green-50'
                  }`}
                  style={{ height: ITEM_HEIGHT }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-semibold text-gray-900">
                        {s.sensorId}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#008029] text-white font-medium">
                        {s.deviceType}
                      </span>
                    </div>
                    <div className="text-sm text-gray-700 mb-1">
                      <span className="font-medium">{s.deviceLabel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        {s.deviceId}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        {s.ipAddress}
                      </span>
                      <span>•</span>
                      <span>{s.sensorLabel}</span>
                      <span>({s.sensorUnit})</span>
                    </div>
                  </div>

                  <button
                    className={`px-5 py-2 rounded-lg font-medium text-sm transition-all flex-shrink-0 ml-4 ${
                      isSelected
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-[#008029] text-white hover:bg-[#006620]'
                    }`}
                  >
                    {isSelected ? 'Remove' : 'Add'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
