import React, { useState, useEffect } from 'react';
import CodePreviewModal from './CodePreiewModal';
import FlagAlertModal from './FlagAlertModal';
import SameContentModal from './SameContentModal';
import SuccessModal from './SucessModal';
import server from '../../host.js'; // ✅ Keep this
import { motion, AnimatePresence } from 'framer-motion';
import DescriptionModal from '../Components/DescriptionEditor/DescriptionModa.jsx';
import MarkdownEditorModal from '../Components/DescriptionEditor/MarkdownEditorWithPreview.jsx';

const AccordionItem = ({ title, onRemove, itemId, updateFlag, flagPlaceholder, arenaId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newFlag, setNewFlag] = useState('');
  const [buttonInfo, setButtonInfo] = useState(null);
  const [newTitle, setNewTitle] = useState(title);
  const [isEditing, setIsEditing] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [isSameContentModalOpen, setIsSameContentModalOpen] = useState(false);
  const [isSuccessModal, setIsSuccessModal] = useState(false);

  //MDX CONTENTS
  const [mdxContent, setMdxContent] = useState('# Hello, World!\nThis is a **test**.')
  const [ showMdxModal, setShowMdxModal ] = useState(false)

  useEffect(() => {
    if (!itemId) return;

    const fetchAccordionType = async () => {
      try {
        const response = await fetch(`${server.url}/api/getAccordionType/${itemId}`); // ✅ Use server.url
        const data = await response.json();
        setButtonInfo(data.type);
      } catch (error) {
        console.error('Failed to fetch accordion type', error);
      }
    };

    fetchAccordionType();
  }, [itemId]);

  const handleSubmitFlag = () => {
    const trimmedFlag = newFlag.trim();
    if (buttonInfo === 'Static') {
      if (trimmedFlag === '') {
        setModalType('empty');
        setShowModal(true);
      } else if (trimmedFlag.includes(' ')) {
        setModalType('space');
        setShowModal(true);
      } else {
        updateFlag(trimmedFlag);
        setNewFlag('');
      }
    }
  };

  const buttonToggle = async () => {
    const newType = buttonInfo === 'Static' ? 'Dynamic' : 'Static';
    try {
      const response = await fetch(`${server.url}/api/updateType/${itemId}`, { // ✅ Use server.url
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: newType }),
      });

      if (response.ok) {
        setButtonInfo(newType);
      }
    } catch (error) {
      console.error('Failed to update button type', error);
    }
  };

  const handleUpdateAccordionTitle = async () => {
    if (!newTitle) {
      setModalType('TitleEmpty');
      setIsSameContentModalOpen(true);
      return;
    }
    if (newTitle === title) {
      setModalType('Title');
      setIsSameContentModalOpen(true);
      return;
    }

    try {
      await fetch(`${server.url}/api/accordionTitle/${itemId}`, { // ✅ Use server.url
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accordTitle: newTitle }),
      });

      setIsEditing(false);
      setIsSuccessModal(true);
    } catch (error) {
      console.error('Failed to update accordion title', error);
    }
  };

  const toggleAccordion = (e) => {
    if (e.key === ' ' || e.keyCode === 32) {
      if (e.target.tagName !== 'INPUT') {
        e.preventDefault();
      }
    }
    setIsOpen(!isOpen);
  };

  const handleKeyPress = (e) => {
    if (e.key === ' ' || e.keyCode === 32) {
      toggleAccordion(e);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.2 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.7, ease: [0.25, 0.8, 0.25, 1] }}
      className="w-full bg-white rounded-md overflow-hidden text-black font-['jost'] shadow-md"
    >
      {/* Header */}
      <div className="w-full h-[50px] flex items-center justify-between px-4 bg-white">
        <button
          onClick={toggleAccordion}
          onKeyDown={handleKeyPress}
          className="flex-1 flex items-center justify-between pr-2 cursor-pointer"
        >
          {isEditing ? (
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="border p-2 rounded-md w-[80%] outline-none"
            />
          ) : (
            <span className="text-md font-medium">{newTitle}</span>
          )}
          <motion.svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </button>

        <div className="flex gap-2 items-center text-sm">
          <button
            onClick={isEditing ? handleUpdateAccordionTitle : () => setIsEditing(true)}
            className="cursor-pointer px-4 py-2 bg-yellow-300 rounded-md hover:bg-yellow-400 transition-all"
          >
            {isEditing ? 'Apply' : 'Edit'}
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: 'auto' },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
            className="overflow-hidden border-t border-gray-200"
          >
            <div className="px-4 py-2 space-y-2">

              <button
              onClick={() => setShowMdxModal(true)}
              className='p-2 bg-amber-300 rounded text-sm cursor-pointer'>Edit Description</button>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder={buttonInfo === 'Static' ? flagPlaceholder : 'Dynamic'}
                  className="flex-1 p-2 border border-gray-300 rounded-md outline-none"
                  value={newFlag}
                  onChange={(e) => setNewFlag(e.target.value)}
                />
                <button
                  onClick={handleSubmitFlag}
                  className={`px-6 py-2 cursor-pointer bg-indigo-700 ${
                    buttonInfo === 'Static' ? 'hover:bg-indigo-600' : 'cursor-not-allowed opacity-50'
                  } text-white rounded-md transition-all`}
                >
                  Submit
                </button>
                <button
                  onClick={buttonToggle}
                  className="cursor-pointer px-6 py-2 bg-purple-700 hover:bg-purple-600 text-white rounded-md transition-all"
                >
                  {buttonInfo === 'Static' ? 'Static' : 'Dynamic'}
                </button>
                <button
                  onClick={() => onRemove(itemId)}
                  className="px-6 cursor-pointer py-2 bg-red-700 hover:bg-red-600 text-white rounded-md transition-all"
                >
                  Remove
                </button>
              </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <FlagAlertModal isOpen={showModal} onClose={() => setShowModal(false)} type={modalType} />
      <SameContentModal isOpen={isSameContentModalOpen} onClose={() => setIsSameContentModalOpen(false)} type={modalType} />
      <SuccessModal isOpen={isSuccessModal} onClose={() => setIsSuccessModal(false)} />
      {/* <DescriptionModal 
        isOpen={showMdxModal}
        onClose={() => setShowMdxModal(false)}
      /> */}

      <MarkdownEditorModal 
      isOpen={showMdxModal}
      onClose={() => setShowMdxModal(false)}
      arenaDataId={arenaId}
      accordionId={itemId}
      />

    </motion.div>
  );
};

export default AccordionItem;
