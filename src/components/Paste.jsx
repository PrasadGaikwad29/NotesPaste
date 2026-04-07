import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.tittle.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] py-10 px-4 flex flex-col items-center">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">📒 Your Pastes</h1>

      {/* Search */}
      <input
        className="border border-gray-400 bg-[#fffef8] text-gray-800 rounded-md px-5 py-3 w-full max-w-lg focus:outline-none focus:ring-2 focus:ring-blue-400 mb-8 shadow"
        type="search"
        placeholder="Search your notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* List */}
      <div className="flex flex-col gap-8 w-full max-w-4xl">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste?._id}
              className="relative bg-[#fffef8] rounded-lg shadow-md p-6 rotate-[-0.3deg]"
            >
              {/* Red margin line */}
              <div className="absolute left-8 top-0 h-full w-[2px] bg-red-400 opacity-60"></div>

              {/* Ruled lines */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom, transparent 29px, #93c5fd 30px)",
                  backgroundSize: "100% 30px",
                }}
              ></div>

              <div className="relative z-10 pl-12">
                {/* Title + Date */}
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {paste.tittle}
                  </h2>
                  <span className="text-sm text-gray-500">
                    {new Date(paste.createdAt).toLocaleString()}
                  </span>
                </div>

                {/* Content */}
                <pre className="text-gray-700 font-mono text-sm max-h-40 overflow-y-auto leading-[30px] whitespace-pre-wrap">
                  {paste.value}
                </pre>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <Link
                    to={`/?pasteId=${paste?._id}`}
                    className="px-3 py-1.5 bg-yellow-400 text-gray-900 rounded-md hover:bg-yellow-500"
                  >
                    Edit
                  </Link>

                  <Link
                    to={`/pastes/${paste?._id}`}
                    className="px-3 py-1.5 bg-blue-400 text-white rounded-md hover:bg-blue-500"
                  >
                    View
                  </Link>

                  <button
                    onClick={() => handleDelete(paste?._id)}
                    className="px-3 py-1.5 bg-red-400 text-white rounded-md hover:bg-red-500"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.tittle);
                      toast.success("Copied to clipboard");
                    }}
                    className="px-3 py-1.5 bg-green-400 text-white rounded-md hover:bg-green-500"
                  >
                    Copy
                  </button>

                  <button
                    onClick={() => {
                      const shareData = {
                        title: paste.tittle,
                        text: paste.value,
                        url: window.location.href,
                      };
                      if (navigator.share) {
                        navigator.share(shareData);
                      } else {
                        const tweetUrl = `https://twitter.com/share?text=${encodeURIComponent(
                          shareData.text,
                        )}&url=${encodeURIComponent(shareData.url)}`;
                        window.open(tweetUrl, "share", "height=400,width=600");
                      }
                    }}
                    className="px-3 py-1.5 bg-purple-400 text-white rounded-md hover:bg-purple-500"
                  >
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center text-lg">
            No pastes found. Try creating one!
          </p>
        )}
      </div>
    </div>
  );
};

export default Paste;
