const NoteInput = ({setNoteContent, setNoteTitle}) => { 
    return (
        <section id="note-container">
        <input type="text" placeholder="Title"onChange={setNoteTitle}/>
        <textarea placeholder="Take a note..." onChange={setNoteContent}/>
        </section>
    )
}

export default NoteInput;