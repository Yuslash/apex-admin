import { useEffect, useState } from "react";
import axios from "axios";
import server from '../../host.js';

export default function ChallengeLevelModal({ isOpen, onClose, challengeId, setRefetched, eventName }) {
  const [levels, setLevels] = useState([]);
  const [selectedLevel, setSelectedLevel] = useState(null);

  useEffect(() => {
    if (isOpen) {
      axios
        .get(`${server.url}/api/challenge-levels`, { params: { eventName } })
        .then((res) => setLevels(res.data));
    }
  }, [isOpen, eventName]);

  const assignLevel = (levelName) => {
    axios.put(`${server.url}/api/arenaData/${challengeId}/challenge-level`, {
      level: levelName,
      eventName: eventName,
    })
      .then(() => {
        setSelectedLevel(null);
        setRefetched();
        onClose();
      })
      .catch((err) => {
        if (err.response && err.response.status === 409) {
          alert(`Level already taken by: ${err.response.data.takenBy}`);
        } else {
          alert("Error occurred while assigning the level.");
        }
      });
  };

  const handleLevelClick = (level) => {
    if (level.taken) {
      alert(`This level is already taken by "${level.takenBy.eventName} - ${level.takenBy.title}"`);
    } else {
      setSelectedLevel(level);
    }
  };

  const handleNoneClick = () => {
    assignLevel("");
    setRefetched();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-6xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Select a Challenge Level</h2>

        <div className="grid grid-cols-10 gap-3 mb-6">
          {levels.map((level) => (
            <button
              key={level.name}
              onClick={() => handleLevelClick(level)}
              title={level.taken ? `Taken by: ${level.takenBy.eventName} - ${level.takenBy.title}` : "Available"}
              className={`text-sm font-semibold py-2 rounded-lg transition duration-200 
                ${level.taken
                  ? "bg-red-600 text-white cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"}`}
            >
              {level.name}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={handleNoneClick}
            className="px-5 py-2 rounded-md bg-yellow-600 hover:bg-yellow-700 text-white font-semibold transition"
          >
            Set to None
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-md bg-gray-700 hover:bg-gray-600 text-white font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>

      {selectedLevel && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-gray-800 rounded-xl p-6 shadow-xl w-full max-w-md text-white">
            <h3 className="text-lg font-bold mb-4">
              Are you sure you want to assign level "{selectedLevel.name}" to this challenge?
            </h3>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setSelectedLevel(null)}
                className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500 text-white font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => assignLevel(selectedLevel.name)}
                className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
