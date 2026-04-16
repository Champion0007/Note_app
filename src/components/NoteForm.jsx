import React, { useState } from "react";

const NoteForm = () => {
  const [text, setText] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      alert("make notes first");
      return;
    }

    setNotes((prev) => [...prev, { id: Date.now(), text }]);

    console.log("random");
    setText("");
  };

  return (
    <div>
      <h1>Note App</h1>
      <label htmlFor="noteInp">Make notes here</label>
      <input
        type="text"
        name="noteInp"
        id="noteInp"
        onChange={(e) => setText(e.target.value)}
        placeholder="Make your Notes here......."
      />

      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
};

export default NoteForm;
