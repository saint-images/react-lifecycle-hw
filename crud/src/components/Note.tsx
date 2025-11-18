import type { Note as NoteType } from "../types";

type NoteProps = {
  note: NoteType;
  onDelete: (id: number) => void;
};

function Note({ note, onDelete }: NoteProps) {
  return (
    <div className="notes__note">
      <span>{note.content}</span>
      <button
        type="button"
        className="notes__delete"
        onClick={() => onDelete(note.id)}
      >
        ✖
      </button>
    </div>
  );
}

export default Note;
