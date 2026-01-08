import React from 'react';

export default function ModalHeader({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="p-6 pb-0">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Cooling Sensors Settings
          </h2>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-white rounded-lg"
        >
          X
        </button>
      </div>
    </div>
  );
}
