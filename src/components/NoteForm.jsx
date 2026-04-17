import React, { useState } from "react";

const NoteForm = ({ setNotes }) => {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;

    setNotes((prev) => [...prev, { id: Date.now(), text }]);

    setText("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        className="flex-1 px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/70 outline-none border border-white/30 focus:ring-2 focus:ring-white/50"
        type="text"
        placeholder="Write your note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleAdd}
        className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl border border-white/30 transition"
      >
        Add
      </button>
    </div>
  );
};

export default NoteForm;
