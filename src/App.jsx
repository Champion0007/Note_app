import React, { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="w-full max-w-2xl backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          📝 Glass Notes App
        </h1>

        <NoteForm setNotes={setNotes} />
        <NoteList notes={notes} setNotes={setNotes} />
      </div>
    </div>
  );
}

export default App;
