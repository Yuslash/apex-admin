import React, { useState } from 'react';
import axios from 'axios';
import server from '../../../host';

const CategoryModal = ({ challengeId, onClose, onSuccess, currentCategory = '' }) => {
  const [mode, setMode] = useState('select'); // 'select' or 'type'
  const [selectedCategory, setSelectedCategory] = useState(currentCategory || '');
  const [loading, setLoading] = useState(false);

  // For showing the message modal
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const [showMessageModal, setShowMessageModal] = useState(false);

  const categories = [
    'Web',
    'AI',
    'Cybersecurity',
    'DevOps',
    'Data Science',
    'Mobile',
    'Other'
  ];

  const handleInputChange = (e) => setSelectedCategory(e.target.value);
  const handleSelectChange = (e) => setSelectedCategory(e.target.value);

  const handleSubmit = async () => {
    if (!selectedCategory.trim()) return;

    try {
      setLoading(true);
      await axios.put(`${server.url}/api/challenges/${challengeId}/category`, {
        category: selectedCategory.trim()
      });
      setMessage('Category updated successfully!');
      setMessageType('success');
      setShowMessageModal(true);
      onSuccess?.();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Failed to update category. Please try again.'
      );
      setMessageType('error');
      setShowMessageModal(true);
      console.error('❌ Failed to update category:', error);
    } finally {
      setLoading(false);
    }
  };

  // Message Modal component inside main component
  const MessageModal = ({ message, type, onClose }) => (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="message-modal-title"
    >
      <div className="bg-white max-w-sm w-full p-6 rounded-2xl shadow-lg border border-gray-300">
        <h3
          id="message-modal-title"
          className={`text-lg font-semibold mb-4 ${
            type === 'success' ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {type === 'success' ? 'Success' : 'Error'}
        </h3>
        <p className="text-gray-800 mb-6">{message}</p>
        <button
          onClick={onClose}
          className="w-full rounded-md bg-black text-white py-2 font-semibold text-sm hover:bg-gray-900 transition focus:outline-none focus:ring-2 focus:ring-black"
        >
          OK
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true"
      >
        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 p-8">
          <h2
            id="modal-title"
            className="text-2xl font-extrabold text-gray-900 mb-8 text-center tracking-tight"
          >
            Choose a Category
          </h2>

          {/* Mode toggle */}
          <div className="flex justify-center mb-8 space-x-6">
            {['select', 'type'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`px-6 py-2 text-sm font-semibold rounded-full transition-shadow duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-black ${
                  mode === m
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {m === 'select' ? 'Select from Options' : 'Type Your Own'}
              </button>
            ))}
          </div>

          {/* Input or Select */}
          {mode === 'type' ? (
            <div className="mb-8">
              <label
                htmlFor="category-input"
                className="block mb-2 text-sm font-semibold text-gray-700 tracking-wide"
              >
                Type Category
              </label>
              <input
                id="category-input"
                type="text"
                value={selectedCategory}
                onChange={handleInputChange}
                placeholder="Enter your category"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-black focus:ring-2 focus:ring-black focus:outline-none transition-shadow duration-300"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          ) : (
            <div className="mb-8">
              <label
                htmlFor="category-select"
                className="block mb-2 text-sm font-semibold text-gray-700 tracking-wide"
              >
                Select Category
              </label>
              <select
                id="category-select"
                value={categories.includes(selectedCategory) ? selectedCategory : ''}
                onChange={handleSelectChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus:border-black focus:ring-2 focus:ring-black focus:outline-none transition-shadow duration-300"
              >
                <option value="" disabled className="text-gray-400">
                  -- Choose a category --
                </option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="text-gray-900">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              onClick={onClose}
              disabled={loading}
              type="button"
              className="inline-flex justify-center rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!selectedCategory.trim() || loading}
              type="button"
              className={`inline-flex justify-center rounded-lg px-6 py-3 text-sm font-semibold tracking-wide transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black ${
                loading || !selectedCategory.trim()
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                  : 'bg-black text-white hover:bg-gray-900 shadow-lg'
              }`}
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
        <MessageModal
          message={message}
          type={messageType}
          onClose={() => {
            setShowMessageModal(false);
            if (messageType === 'success') onClose?.();
          }}
        />
      )}
    </>
  );
};

export default CategoryModal;
