
const chatHistory = document.getElementById('chat-history');
const chatInput = document.getElementById('chat-input');
const notesContainer = document.getElementById('notes-container');

// Handle chat input
chatInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const message = chatInput.value;
        chatInput.value = '';
        displayMessage('You', message);
        getBotResponse(message);
    }
});

// Display a message in the chat history
function displayMessage(sender, message) {
    const messageElement = document.createElement('p');
    messageElement.innerHTML = `<strong>${sender}:</strong> ${message}`;
    chatHistory.appendChild(messageElement);
}

// Get a response from the bot
async function getBotResponse(message) {
    const response = searchNotes(message);
    displayMessage('FullTask AI Pro', response);
}

function searchNotes(query) {
    const results = [];
    for (const subject in notes) {
        for (const note of notes[subject]) {
            if (note.title.toLowerCase().includes(query.toLowerCase()) || note.content.toLowerCase().includes(query.toLowerCase())) {
                results.push(note);
            }
        }
    }

    if (results.length > 0) {
        let response = "Here's what I found:\n";
        for (const result of results) {
            response += `* ${result.title}: ${result.content}\n`;
        }
        return response;
    } else {
        return "I couldn't find any notes matching your query.";
    }
}


// Handle subject selection
const subjectLinks = document.querySelectorAll('header nav a');
subjectLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const subject = this.dataset.subject;
        displayNotes(subject);
    });
});
