import { useState } from "react";
import Modal from "./pages/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
     console.log("Modal Closed")
    setIsModalOpen(true)
  };
  const closeModal = () => {
    console.log("Modal Closed")
    setIsModalOpen(false)
  };

  return (
    <>
      <div>
        <button onClick={openModal}>Open Modal</button>
        <Modal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </>
  )
}

export default App
