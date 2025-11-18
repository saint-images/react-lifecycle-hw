import { useEffect, useState } from "react";
import "./App.css";
import type { Note as NoteType } from "./types.ts";
import Note from "./components/Note.tsx";
import NotesForm from "./components/NotesForm.tsx";

function App() {
  const [notes, setNotes] = useState<NoteType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshNotes = (): Promise<void> => {
    return fetch("http://localhost:7070/notes")
      .then((response) => response.json())
      .then((notes) => {
        setNotes(notes);
      })
    ;
  };

  const onNoteDelete = (id: number): void => {
    fetch(`http://localhost:7070/notes/${id}`, { method: "DELETE" })
      .then(() => {
        refreshNotes();
      });
  };

  const onFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const content = (formData.get("content") as string).trim();
    if (content.length === 0) {
      return;
    }

    fetch("http://localhost:7070/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id: 0, content })
    })
      .then(() => {
        refreshNotes();
      })
    ;

    event.currentTarget.reset();
  };

  useEffect(() => {
    refreshNotes()
      .then(() => {
        setIsLoading(false);
      })
    ;
  }, []);

  return (
    <div className="app">
      <div className="notes__header">
        <h3 className="notes__title">Notes</h3>
        <button
          type="button"
          className="notes__reload"
          onClick={refreshNotes}
        >
          ↻
        </button>
      </div>
      <div className="notes__notes-list">
        {isLoading ? "Loading..." : notes.map((note) => (
          <Note key={note.id} note={note} onDelete={() => onNoteDelete(note.id)} />
        ))}
      </div>
      <NotesForm onSubmit={onFormSubmit} />
    </div>
  )
}

export default App;
