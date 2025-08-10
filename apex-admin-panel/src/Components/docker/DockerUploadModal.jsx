import { useState, useEffect } from "react";
import axios from "axios";
import { Upload, Trash2, CheckCircle, XCircle } from "lucide-react"; // Lucide icons

import server from "../../../host.js"; // Assuming you have a server.js file for the base URL

const DockerUploadModal = ({ isOpen, closeModal, arenadata, arenaId }) => {
  const [uploaded, setUploaded] = useState(false);
  const [filename, setFilename] = useState("");
  const [dockerStatus, setDockerStatus] = useState("");
  const [dockerName, setDockerName] = useState("");
  const [loading, setLoading] = useState(false);
  const [dockerError, setDockerError] = useState("");

  useEffect(() => {
    if (isOpen && arenadata) {
      initializeDockerData();
    }
  }, [isOpen, arenadata]);

  const initializeDockerData = () => {
    const challengeLevel = arenadata.challengeLevel;
    setDockerName(challengeLevel);

    if (arenadata.docker?.dockerName) {
      setUploaded(true);
      setFilename(arenadata.docker.dockerName);
      setDockerStatus(arenadata.docker.status);
    } else {
      resetDockerState();
    }
  };

  const resetDockerState = () => {
    setFilename("");
    setDockerStatus("");
    setDockerName("");
    setUploaded(false);
    setDockerError("");
  };

  const validateAndUpload = () => {
    if (!arenadata.challengeLevel) {
      setDockerError("Challenge level not selected. Please select a challenge level first.");
      return;
    }
    setDockerError(""); // Clear previous errors
    document.getElementById("dockerFileInput").click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setDockerError("");
    try {
      await uploadFile(file);
    } catch (error) {
      setDockerError("Failed to upload the Docker file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("challengeLevel", arenadata.challengeLevel);

    const dockerFileName = `${arenadata.challengeLevel}.tar`;

    await axios.post(`${server.url}/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await updateDockerData(dockerFileName);
    setUploaded(true);
    setFilename(dockerFileName);
    setDockerStatus("Uploaded");
  };

  const updateDockerData = async (dockerFileName) => {
    const dockerData = { status: "Uploaded", dockerName: dockerFileName };
    await axios.post(`${server.url}/api/arenaData/${arenaId}/update-docker`, dockerData);
  };

  const handleDelete = async () => {
    setLoading(true);
    setDockerError("");
    try {
      await deleteFileFromServer();
      await resetDockerData();
    } catch (error) {
      setDockerError("Failed to delete the Docker file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteFileFromServer = async () => {
    await axios.post(`${server.url}/delete`, { filename });
  };

  const resetDockerData = async () => {
    const resetData = { status: "Stopped", dockerName: "" };
    await axios.post(`${server.url}/api/arenaData/${arenaId}/update-docker`, resetData);
    resetDockerState();
  };

  const handleClose = () => {
    closeModal();
    resetDockerState();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-md bg-transparent transition-opacity duration-300">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 transform transition-all duration-300 ease-in-out scale-95 hover:scale-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Docker File Upload</h2>

        <div className="space-y-6">
          {/* Error message */}
          {dockerError && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm text-center">
              {dockerError}
            </div>
          )}

          {/* Upload Button */}
          <div className="flex justify-center">
            <button
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-500 transition duration-200"
              onClick={validateAndUpload}
              disabled={loading}
            >
              <Upload className="mr-3" />
              {uploaded ? "Replace Docker File" : "Upload Docker File"}
            </button>
          </div>

          {/* Uploaded file info */}
          {uploaded && (
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">Status: {dockerStatus}</p>
              <p className="font-semibold text-gray-800">Docker File: {dockerName}</p>
              <button
                className="flex items-center mx-auto mt-4 px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-500 transition duration-200"
                onClick={handleDelete}
                disabled={loading}
              >
                <Trash2 className="mr-3" />
                Delete Docker File
              </button>
            </div>
          )}
        </div>

        {/* Hidden file input */}
        <input
          type="file"
          id="dockerFileInput"
          className="hidden"
          onChange={handleFileChange}
          disabled={loading}
        />

        {/* Modal Footer */}
        <div className="mt-6 flex justify-between">
          <button
            className="flex items-center px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow-md hover:bg-gray-300 transition duration-200"
            onClick={handleClose}
            disabled={loading}
          >
            <XCircle className="mr-3" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DockerUploadModal;
