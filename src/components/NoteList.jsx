import React from "react";
import NoteItem from "./NoteItem";

const NoteList = ({ notes, setNotes }) => {
  return (
    <div className="space-y-3">
      {notes.length === 0 ? (
        <p className="text-white/70 text-center">No notes yet...</p>
      ) : (
        notes.map((note) => (
          <NoteItem key={note.id} note={note} setNotes={setNotes} />
        ))
      )}
    </div>
  );
};

export default NoteList;