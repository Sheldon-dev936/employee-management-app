// Employee Management System - Main JavaScript File

document.addEventListener('DOMContentLoaded', () => {
    // Optional form sumbission handling for aesthetics
    const newContactForm = document.getElementById('newContactForm');
    if (newContactForm) {
        newContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Contact saved successfully! (Mock submission)');
            newContactForm.reset();
        });
    }
});

// Action functions for table buttons
function viewDetails() {
    alert('Viewing contact details...');
}

function editContact() {
    // The Edit button must trigger a JavaScript alert() indicating an edit action.
    alert('Edit action triggered. You are about to edit this contact.');
}

function deleteContact() {
    // The Delete button must trigger a JavaScript confirm() dialog with the text: 'Are you sure you want to delete?'
    const confirmDelete = confirm('Are you sure you want to delete?');
    
    if (confirmDelete) {
        console.log('Contact deleted.');
        // Optionally, an alert here could indicate success if this was a full system
        // alert('Item deleted.'); 
    } else {
        console.log('Deletion cancelled.');
    }
}
