function addNote() {
    const noteInput = document.getElementById('note-input');
    const noteText = noteInput.value;

    if (noteText === '') return;

    const notesGrid = document.getElementById('notes-grid');

    const noteDiv = document.createElement('div');
    noteDiv.className = 'note';
    noteDiv.innerHTML = `
        <p>${noteText}</p>
        <button onclick="deleteNote(this)">Delete</button>
    `;

    notesGrid.appendChild(noteDiv);
    noteInput.value = '';
}

function deleteNote(button) {
    const noteDiv = button.parentElement;
    noteDiv.remove();
}