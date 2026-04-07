import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [tittle, setTittle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  const textareaRef = useRef(null);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((item) => item._id === pasteId);
      if (paste) {
        setTittle(paste.tittle);
        setValue(paste.value);
      }
    }
  }, [pasteId]);

  const createPaste = () => {
    const paste = {
      tittle,
      value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    pasteId ? dispatch(updateToPastes(paste)) : dispatch(addToPastes(paste));

    setTittle("");
    setValue("");
    setSearchParams({});
  };

  return (
    <div className="flex justify-center px-4 py-6">
      <div className="w-full max-w-4xl bg-[#fffef8] shadow-xl rounded-xl p-6">
        {/* Title */}
        <input
          className="w-full mb-4 text-2xl font-semibold bg-transparent border-b border-gray-400 text-gray-800 placeholder-gray-400 focus:outline-none"
          type="text"
          placeholder="Notes Title"
          value={tittle}
          onChange={(e) => setTittle(e.target.value)}
        />

        {/* Notebook */}
        <div
          className="relative cursor-text"
          onClick={() => textareaRef.current?.focus()}
        >
          {/* Red margin */}
          <div className="absolute top-0 left-10 h-full w-[2px] bg-red-400 opacity-60"></div>

          {/* Lines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, transparent 29px, #93c5fd 30px)",
              backgroundSize: "100% 30px",
            }}
          ></div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            className="custom-scrollbar relative z-10 w-full h-[420px] pl-14 pr-4 pt-2 pb-4 bg-transparent text-gray-800 font-mono leading-[30px] resize-none focus:outline-none overflow-y-auto"
            placeholder="Start writing your notes..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={createPaste}
            className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow"
          >
            {pasteId ? "Update Note" : "Save Note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
