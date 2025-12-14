// Get elements
const addNoteBtn = document.getElementById('addNoteBtn');
const popupOverlay = document.getElementById('popupOverlay');
const closePopup = document.getElementById('closePopup');
const noteForm = document.getElementById('noteForm');
const notesGrid = document.getElementById('notesGrid');
const viewPopupOverlay = document.getElementById('viewPopupOverlay');
const closeViewPopup = document.getElementById('closeViewPopup');

// Array to store notes
let notes = [];

// Open popup when + button is clicked
addNoteBtn.addEventListener('click', () => {
    popupOverlay.classList.add('active');
});

// Close popup when X button is clicked
closePopup.addEventListener('click', () => {
    popupOverlay.classList.remove('active');
    noteForm.reset();
});

// Close popup when clicking outside the popup content
popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('active');
        noteForm.reset();
    }
});

// Close view popup
closeViewPopup.addEventListener('click', () => {
    viewPopupOverlay.classList.remove('active');
});

viewPopupOverlay.addEventListener('click', (e) => {
    if (e.target === viewPopupOverlay) {
        viewPopupOverlay.classList.remove('active');
    }
});

// Get current date in DD-MM-YY format
function getCurrentDate() {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = String(today.getFullYear()).slice(-2);
    return `${day}-${month}-${year}`;
}

// Function to get title class based on length
function getTitleClass(title) {
    if (title.length > 50) return 'very-long-title';
    if (title.length > 30) return 'long-title';
    return '';
}

// Function to show note detail
function viewNote(index) {
    const note = notes[index];
    document.getElementById('viewNoteDate').textContent = note.date;
    document.getElementById('viewNoteTitle').textContent = note.title;
    document.getElementById('viewNoteText').textContent = note.content;
    viewPopupOverlay.classList.add('active');
}

// Function to delete note
function deleteNote(index, cardElement) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes.splice(index, 1);
        cardElement.remove();
    }
}

// Function to toggle menu dropdown
function toggleMenu(menuElement, event) {
    event.stopPropagation();
    
    // Close all other open menus
    document.querySelectorAll('.note-menu-dropdown').forEach(dropdown => {
        if (dropdown !== menuElement.querySelector('.note-menu-dropdown')) {
            dropdown.classList.remove('active');
        }
    });

    // Toggle current menu
    const dropdown = menuElement.querySelector('.note-menu-dropdown');
    dropdown.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.note-menu')) {
        document.querySelectorAll('.note-menu-dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// Handle form submission
noteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('noteTitle').value;
    const content = document.getElementById('noteContent').value;
    const date = getCurrentDate();

    // Add to notes array
    notes.unshift({ title, content, date });

    // Create new note card
    const newNoteCard = document.createElement('div');
    newNoteCard.className = 'note-card';
    const titleClass = getTitleClass(title);
    const preview = content.substring(0, 100) + (content.length > 100 ? '...' : '');
    
    newNoteCard.innerHTML = `
        <div class="note-card-content">
            <div class="note-date">${date}</div>
            <div class="note-card-preview">${preview}</div>
            <div class="note-card-title ${titleClass}">${title}</div>
            <div class="note-card-footer">
                <div class="note-menu">
                    ⋯
                    <div class="note-menu-dropdown">
                        <div class="note-menu-item delete">Delete</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add click event to view full note (on card, not on menu)
    newNoteCard.addEventListener('click', (e) => {
        if (!e.target.closest('.note-menu')) {
            viewNote(0);
        }
    });

    // Add click event for menu toggle
    const menuBtn = newNoteCard.querySelector('.note-menu');
    menuBtn.addEventListener('click', (e) => {
        toggleMenu(menuBtn, e);
    });

    // Add click event for delete button
    const deleteBtn = newNoteCard.querySelector('.note-menu-item.delete');
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteNote(0, newNoteCard);
    });

    // Add new card to grid
    notesGrid.insertBefore(newNoteCard, notesGrid.firstChild);

    // Close popup and reset form
    popupOverlay.classList.remove('active');
    noteForm.reset();

    // Show success message
    alert('Note added successfully!');
});