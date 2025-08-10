import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const toolbarOptions = [
  { command: "bold", icon: <strong>B</strong>, label: "Bold" },
  { command: "italic", icon: <em>I</em>, label: "Italic" },
  { command: "code", icon: <code>{`{}`}</code>, label: "Code" },
];

export default function DescriptionModal({ isOpen, onClose }) {
  const editorRef = useRef(null);
  const [htmlContent, setHtmlContent] = useState("");
  const [activeCommands, setActiveCommands] = useState(new Set());

  useEffect(() => {
    if (isOpen && editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
      updateActiveCommands();
      setTimeout(() => {
        editorRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const execCommand = (cmd) => {
    if (cmd === "code") {
      toggleCodeFormat();
    } else {
      document.execCommand(cmd, false, null);
    }
    updateActiveCommands();
    setHtmlContent(editorRef.current.innerHTML);
  };

  const toggleCodeFormat = () => {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);

    let ancestor = sel.anchorNode;
    while (ancestor && ancestor !== editorRef.current) {
      if (ancestor.nodeName === "CODE") {
        const codeNode = ancestor;
        const parent = codeNode.parentNode;
        while (codeNode.firstChild) {
          parent.insertBefore(codeNode.firstChild, codeNode);
        }
        parent.removeChild(codeNode);
        setHtmlContent(editorRef.current.innerHTML);
        return;
      }
      ancestor = ancestor.parentNode;
    }

    if (!sel.isCollapsed) {
      const codeElem = document.createElement("code");
      try {
        range.surroundContents(codeElem);
      } catch {
        document.execCommand(
          "insertHTML",
          false,
          `<code>${sel.toString()}</code>`
        );
      }
    } else {
      const codeElem = document.createElement("code");
      codeElem.innerHTML = "\u200b";
      range.insertNode(codeElem);

      const newRange = document.createRange();
      newRange.setStart(codeElem.firstChild, 1);
      newRange.collapse(true);

      sel.removeAllRanges();
      sel.addRange(newRange);
    }
    setHtmlContent(editorRef.current.innerHTML);
  };

  const updateActiveCommands = () => {
    const active = new Set();
    toolbarOptions.forEach((opt) => {
      if (opt.command === "code") {
        const sel = window.getSelection();
        if (sel.anchorNode) {
          let node = sel.anchorNode;
          while (node && node !== editorRef.current) {
            if (node.nodeName === "CODE") {
              active.add("code");
              break;
            }
            node = node.parentNode;
          }
        }
      } else if (document.queryCommandState(opt.command)) {
        active.add(opt.command);
      }
    });
    setActiveCommands(active);
  };

  const handleInput = () => {
    setHtmlContent(editorRef.current.innerHTML);
    updateActiveCommands();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          <motion.div
            className="relative rounded-3xl w-11/12 max-w-5xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.75)",
              backdropFilter: "blur(15px)",
              boxShadow:
                "0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 0 10px rgba(255,255,255,0.2)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300 select-none">
              <h2 className="text-2xl font-semibold text-gray-900">
                Description Editor
              </h2>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="text-gray-600 hover:text-gray-900 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex gap-4 p-4 h-[600px]">
              {/* Editor Section */}
              <div className="flex flex-col flex-1">
                <div className="flex space-x-2 mb-3">
                  {toolbarOptions.map((opt) => (
                    <button
                      key={opt.command}
                      type="button"
                      title={opt.label}
                      onClick={() => execCommand(opt.command)}
                      className={`flex items-center justify-center w-9 h-9 rounded-md border transition
                        ${
                          activeCommands.has(opt.command)
                            ? "bg-blue-600 border-blue-600 text-white shadow-md"
                            : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
                        }
                      `}
                    >
                      {opt.icon}
                    </button>
                  ))}
                </div>
                <div
                  ref={editorRef}
                  className="border border-gray-300 rounded-lg p-4 flex-1 overflow-auto focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 font-sans text-base leading-relaxed"
                  contentEditable
                  onInput={handleInput}
                  suppressContentEditableWarning={true}
                  spellCheck={false}
                  role="textbox"
                  aria-multiline="true"
                  onKeyUp={updateActiveCommands}
                  onClick={updateActiveCommands}
                />
              </div>

              {/* Preview Section */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-sm font-medium text-gray-600 mb-7 px-1">
                  Preview
                </h3>
                <div
                  className="border border-gray-300 rounded-lg p-4 flex-1 overflow-auto bg-gray-50 font-sans text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}