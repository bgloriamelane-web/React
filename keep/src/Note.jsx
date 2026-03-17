function Note({note, deleteNote}){

  return(
    <div className="note">

      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <button onClick={deleteNote}>
        Delete
      </button>

    </div>
  );
}

export default Note;