import React, { useState } from "react";

export default function NoteGame({ onExit }) {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [selectedColor, setSelectedColor] = useState("blue");

  const colorOptions = [
    {
      name: "blue",
      bg: "bg-blue-100",
      border: "border-blue-300",
      text: "text-blue-600",
    },
    {
      name: "green",
      bg: "bg-green-100",
      border: "border-green-300",
      text: "text-green-600",
    },
    {
      name: "yellow",
      bg: "bg-yellow-100",
      border: "border-yellow-300",
      text: "text-yellow-600",
    },
    {
      name: "red",
      bg: "bg-red-100",
      border: "border-red-300",
      text: "text-red-600",
    },
    {
      name: "purple",
      bg: "bg-purple-100",
      border: "border-purple-300",
      text: "text-purple-600",
    },
    {
      name: "pink",
      bg: "bg-pink-100",
      border: "border-pink-300",
      text: "text-pink-600",
    },
  ];

  const handleAddNote = () => {
    if (!noteText) return alert("Please enter a note.");
    const newNote = {
      id: Date.now(),
      text: noteText,
      color: selectedColor,
    };
    setNotes((prev) => [...prev, newNote]);
    setNoteText("");
    setSelectedColor("blue");
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-blue-50 flex flex-col items-center justify-center p-6">
      <img
        src="/assets/back.png"
        alt="Back"
        onClick={onExit}
        className="absolute top-4 left-4 w-14 cursor-pointer hover:scale-110 transition"
      />

      <div className="max-w-3xl w-full mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-8">
          🎨 Colorful Notes
        </h2>

        <div className="grid grid-cols-1 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Note Text
            </label>
            <input
              type="text"
              placeholder="What's on your mind?"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-blue-100 focus:border-blue-400 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Color
            </label>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full ${color.bg} border-2 ${
                    selectedColor === color.name
                      ? "border-gray-700"
                      : "border-transparent"
                  } transition-all hover:scale-110`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleAddNote}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-md"
          >
            Add Note
          </button>
        </div>

        {notes.length === 0 ? (
          <div className="text-center p-8 bg-blue-50 rounded-xl border-2 border-dashed border-blue-200">
            <p className="text-xl text-blue-700 mb-2">
              No notes yet. Start creating! ✏️
            </p>
            <p className="text-blue-400">Add your first colorful note above</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {notes.map((note) => {
              const color =
                colorOptions.find((c) => c.name === note.color) ||
                colorOptions[0];
              return (
                <div
                  key={note.id}
                  className={`flex items-start p-5 rounded-xl ${color.bg} border-2 ${color.border} hover:shadow-md transition-all group`}
                >
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${color.text} mb-1`}>
                      {note.color.charAt(0).toUpperCase() + note.color.slice(1)}{" "}
                      Note
                    </div>
                    <div className="text-gray-800">{note.text}</div>
                  </div>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-600 transition-opacity"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
