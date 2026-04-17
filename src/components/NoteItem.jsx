import React, { useState } from "react";

const NoteItem = ({ note, setNotes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(note.text);

  const handleDelete = () => {
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  };

  const handleEdit = () => {
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, text: newText } : n)),
    );
    setIsEditing(false);
  };

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 shadow-md">
      {isEditing ? (
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 rounded-lg bg-white/20 text-white outline-none border border-white/30"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button
            onClick={handleEdit}
            className="px-3 py-2 bg-green-400/30 hover:bg-green-400/50 text-white rounded-lg"
          >
            Save
          </button>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <p className="text-white">{note.text}</p>

          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-blue-400/30 hover:bg-blue-400/50 text-white rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-red-400/30 hover:bg-red-400/50 text-white rounded-lg"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteItem;
