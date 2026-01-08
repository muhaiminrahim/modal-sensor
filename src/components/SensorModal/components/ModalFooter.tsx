import React from 'react';

export default function ModalFooter({
  total,
  totalSelected,
  setIsOpen,
}: {
  total: number;
  totalSelected: number;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="p-6 pt-3 pb-3 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
      <p className="text-sm text-gray-600">
        {totalSelected} sensor{totalSelected !== 1 ? 's' : ''} selected from{' '}
        {total} total
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => setIsOpen(false)}
          className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-white font-medium text-gray-700 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            alert(`Saved ${totalSelected} sensors!`);
            setIsOpen(false);
          }}
          className="px-6 py-2.5 bg-[#008029] text-white rounded-lg hover:bg-[#006620] font-medium transition-all"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
