import Note from "./Note";

function NotesGrid({notes, deleteNote}){

  return(
    <div className="notes-grid">

      {notes.map((note,index)=>(
        <Note
          key={index}
          note={note}
          deleteNote={()=>deleteNote(index)}
        />
      ))}

    </div>
  );
}

export default NotesGrid;