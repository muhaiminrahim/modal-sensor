import { useState } from 'react';
import SensorModal from './components/SensorModal';

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <div className="fixed inset-0 w-full flex items-center justify-center">
        <div className="text-center">
          <button
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 bg-[#008029] text-white rounded-lg font-medium transition-all"
          >
            Open Modal
          </button>
        </div>
      </div>
    );
  }

  return <SensorModal setIsOpen={setIsOpen} />;
}
