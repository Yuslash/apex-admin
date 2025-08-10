import React from "react";
import { X } from "lucide-react";
import server from '../../host.js';


const DifficultyModal = ({ isOpen, onClose, arenaId, setRefetchData }) => {
  if (!isOpen) return null;

  const handleSelect = async (level) => {

    const response = await fetch(`${server.url}/api/update-difficulty/${arenaId}`, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ difficulty: level }),
    })

    if(response.ok) {
        onClose();
        setRefetchData(prev => !prev)
    }

  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-[24rem] rounded-2xl bg-[#1E1E2F]/90 backdrop-blur-lg shadow-2xl border border-white/10 p-8 animate-fadeIn">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition duration-200 cursor-pointer"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <h2 className="text-center text-2xl font-semibold text-white mb-6 tracking-wide">
          Choose Your Challenge
        </h2>

        <div className="space-y-4">
          {/* Easy */}
          <button
            onClick={() => handleSelect("Easy")}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-green-400 via-emerald-500 to-green-400 hover:brightness-110 transition-all duration-200 ring-1 ring-emerald-500/40 shadow-md cursor-pointer"
          >
            Easy
          </button>

          {/* Intermediate */}
          <button
            onClick={() => handleSelect("Intermediate")}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 hover:brightness-110 transition-all duration-200 ring-1 ring-amber-400/40 shadow-md cursor-pointer"
          >
            Intermediate
          </button>

          {/* Hard */}
          <button
            onClick={() => handleSelect("Hard")}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-rose-500 via-red-600 to-rose-500 hover:brightness-110 transition-all duration-200 ring-1 ring-rose-500/40 shadow-md cursor-pointer"
          >
            Hard
          </button>
        </div>
      </div>
    </div>
  );
};

export default DifficultyModal;
