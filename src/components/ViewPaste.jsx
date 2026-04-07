import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiCopy } from "react-icons/fi";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((item) => item._id === id);

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.value);
    toast.success("Copied to clipboard");
  };

  if (!paste) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 text-gray-700">
        <p className="text-xl">⚠️ Paste not found</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 px-4">
      <div className="w-full max-w-4xl shadow-xl rounded-xl bg-[#fdfdf7] p-6 rotate-[-0.5deg]">
        {/* Title */}
        <div className="text-2xl font-semibold mb-4 border-b border-gray-400 pb-2 text-gray-800">
          {paste.tittle}
        </div>

        <div className="relative">
          {/* Red margin line */}
          <div className="absolute top-0 left-10 h-full w-[2px] bg-red-400 opacity-70"></div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700 z-20"
          >
            <FiCopy size={18} />
          </button>

          {/* Ruled paper background */}
          <div
            className="absolute inset-0 pointer-events-none rounded-lg"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, transparent 29px, #60a5fa 30px)",
              backgroundSize: "100% 30px",
            }}
          ></div>

          {/* Content */}
          <div className="relative z-10 pl-14 pr-4 pt-2 pb-4 h-[420px] overflow-y-auto text-gray-800 font-mono leading-[30px] whitespace-pre-wrap">
            {paste.value}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
