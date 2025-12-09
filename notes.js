const notes = {
    mathematics: [
        { title: 'Calculus I', content: 'This is a note on Calculus I.' },
        { title: 'Linear Algebra', content: 'This is a note on Linear Algebra.' },
    ],
    'computer-science': [
        { title: 'Data Structures', content: 'This is a note on Data Structures.' },
        { title: 'Algorithms', content: 'This is a note on Algorithms.' },
    ],
    physics: [
        { title: 'Mechanics', content: 'This is a note on Mechanics.' },
        { title: 'Electromagnetism', content: 'This is a note on Electromagnetism.' },
    ],
    chemistry: [
        { title: 'Organic Chemistry', content: 'This is a note on Organic Chemistry.' },
        { title: 'Inorganic Chemistry', content: 'This is a note on Inorganic Chemistry.' },
    ],
    biology: [
        { title: 'Genetics', content: 'This is a note on Genetics.' },
        { title: 'Cell Biology', content: 'This is a note on Cell Biology.' },
    ],
};

function displayNotes(subject) {
    const notesContainer = document.getElementById('notes-container');
    notesContainer.innerHTML = '';

    if (notes[subject]) {
        notes[subject].forEach(note => {
            const noteElement = document.createElement('div');
            noteElement.classList.add('note');
            noteElement.innerHTML = `
                <h3>${note.title}</h3>
                <p>${note.content}</p>
            `;
            notesContainer.appendChild(noteElement);
        });
    } else {
        notesContainer.innerHTML = '<p>No notes found for this subject.</p>';
    }
}
