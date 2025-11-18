import React from "react";

type NotesFormProps = {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

function NotesForm({ onSubmit }: NotesFormProps) {
  return (
    <form
      className="notes__form"
      onSubmit={onSubmit}
    >
      <input
        type="text"
        name="content"
        placeholder="New note"
        className="notes__input"
      />
      <button
        type="submit"
        className="notes__send"
      >
        ➡
      </button>
    </form>
  );
}

export default NotesForm;
