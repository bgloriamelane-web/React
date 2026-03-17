import { useState } from "react";

function CreateNote({addNote}){

  const [note, setNote] = useState({
    title:"",
    content:""
  });

  function handleChange(e){
    const {name,value} = e.target;

    setNote(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function submitNote(e){
    e.preventDefault();
    addNote(note);

    setNote({
      title:"",
      content:""
    });
  }

  return(
    <form className="create-note">

      <input
        name="title"
        placeholder="Title"
        value={note.title}
        onChange={handleChange}
      />

      <textarea
        name="content"
        placeholder="Take a note..."
        value={note.content}
        onChange={handleChange}
      />

      <button onClick={submitNote}>Add</button>

    </form>
  );
}

export default CreateNote;