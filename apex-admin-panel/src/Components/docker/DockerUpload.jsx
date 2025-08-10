import { useState } from "react";
import DockerUploadModal from "./DockerUploadModal"; // Import the modal

export default function DockerUpload({ arenadata, arenaId, setRefetchData }) {
  const [isModalOpen, setIsModalOpen] = useState(false); // Track if modal is open

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div
        className="w-[100%] h-[50px] rounded bg-white p-4 cursor-pointer hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow flex justify-center items-center"
        onClick={handleOpenModal} // Open the modal when clicked
      >
        <img
          className="w-full h-full object-contain"
          src="/docker2.png"
          alt="Docker Button"
        />
      </div>

      <DockerUploadModal
        setRefetchData={setRefetchData}
        isOpen={isModalOpen} // Pass modal state to modal component
        closeModal={handleCloseModal} // Function to close modal
        arenadata={arenadata} // Pass arenadata to modal
        arenaId={arenaId} // Pass arenaId to modal
      />
    </>
  );
}
