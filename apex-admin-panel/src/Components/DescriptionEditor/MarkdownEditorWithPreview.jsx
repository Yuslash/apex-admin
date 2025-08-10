import React, { useState, useEffect } from "react";
import MDEditor from "@uiw/react-md-editor";
import { motion, AnimatePresence } from "framer-motion";
import remarkBreaks from "remark-breaks";
import server from "../../../host.js";

function MarkdownEditorModal({
  isOpen,
  onClose,
  initialValue, // fallback only
  arenaDataId,
  accordionId,
}) {
  const [value, setValue] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Fetch markdown when modal opens
  useEffect(() => {
    const fetchMarkdown = async () => {
      if (!isOpen || !accordionId) return;
      setIsLoading(true);
      try {
        const response = await fetch(
          `${server.url}/api/accordionDescription/${accordionId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch markdown");
        }
        const data = await response.json();
        setValue(data.description || "");
      } catch (err) {
        console.error("Error fetching markdown:", err);
        setValue(""); // fallback
      } finally {
        setIsLoading(false);
      }
    };

    fetchMarkdown();
  }, [isOpen, accordionId]);

  const saveMarkdown = async () => {
    if (!arenaDataId || accordionId === undefined) {
      alert("Missing arenaDataId or accordionId");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch(
        `${server.url}/api/updateAccordionDescription`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            arenaDataId,
            accordionId,
            markdown: value,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save markdown");
      }

      alert("Markdown saved successfully!");
      onClose();
    } catch (error) {
      alert("Error saving markdown: " + error.message);
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(20px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex justify-center items-center z-60 pointer-events-none"
            aria-modal="true"
            role="dialog"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
          >
            <motion.div
              className="pointer-events-auto rounded-3xl w-11/12 max-w-6xl p-8"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: "rgba(18, 18, 20, 0.85)",
                backdropFilter: "blur(25px)",
                boxShadow:
                  "0 8px 32px 0 rgba(0, 0, 0, 0.8), 0 0 15px rgba(0, 0, 0, 0.7)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#ddd",
              }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <h2
                id="modal-title"
                className="text-3xl font-semibold mb-6 select-none"
                style={{ color: "#eee" }}
              >
                Markdown Editor
              </h2>

              {isLoading ? (
                <div className="text-gray-400 text-center text-lg">Loading...</div>
              ) : (
                <MDEditor
                  value={value}
                  onChange={setValue}
                  height={500}
                  previewOptions={{
                    remarkPlugins: [remarkBreaks],
                  }}
                  textareaProps={{ disabled: isSaving }}
                />
              )}

              <div className="flex justify-end mt-6 space-x-4">
                <button
                  onClick={saveMarkdown}
                  disabled={isSaving || isLoading}
                  className={`px-6 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition cursor-pointer ${
                    isSaving || isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isSaving ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={onClose}
                  disabled={isSaving}
                  className="px-6 py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white font-semibold transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default MarkdownEditorModal;
