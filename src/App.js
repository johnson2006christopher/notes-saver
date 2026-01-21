// importing react and hooks 
// useState is for managing state 
// useEffect is for side effects , typically used for data fetching or subscriptions
import React, { useState, useEffect } from 'react';

// the main component / function gto be exported
// it returns the JSX to be rendered
function NotesApp() {
  // 1. State declarations
  // useState is a hook that allows you to add state to your function components
  // useState returns an array with two elements: the current state value and a function to update it
  // useState([]) is used to initialize the state with an empty array and also it creates changeable state variables
  const [notes, setNotes] = useState([]);                    // Holds all saved notes (array of objects)
  const [currentTitle, setCurrentTitle] = useState('');     // Title being typed in the form
  const [currentContent, setCurrentContent] = useState('');  // Content being typed in the form
  // useState(null) => we are not editing any note
  const [editingId, setEditingId] = useState(null);          // ID of the note currently being edited (null = adding new)

  // 2. Load notes from localStorage when the component first mounts
  // useEffect is a hook that allows you to perform side effects in your function components ,like saving and loading data
  // useEffect(() => {}, []) => runs only once after first render (mount)
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');        // Get saved data from browser storage (localStorage)before it returns null
    if (savedNotes) {                                        // If there are saved notes   run the code below {}
      setNotes(JSON.parse(savedNotes));                      // Convert JSON string back to JavaScript array
    }
  }, []); // Empty array → runs only once after first render (mount) / first component render

  // 3. Save notes to localStorage whenever the 'notes' array changes
  useEffect(() => {
    // json.stringify() => convert array to JSON string
    localStorage.setItem('notes', JSON.stringify(notes));    // Convert array to JSON string and save to localStorage
  }, [notes]); // Runs every time 'notes' changes / component re-render

  // 4. Function to add a new note OR update an existing note
  const addOrUpdateNote = (e) => {                            // e is the event object
    e.preventDefault();                                      // Prevent page reload on form submit

    // validation to check if the title and content are not empty by using trim() to remove whitespace
    if (!currentTitle.trim() || !currentContent.trim()) {    // Validation: don't allow empty notes
      alert('Please fill in both title and content');        // Alert user if title or content is empty
      return;                                                // Exit function if validation fails to avoid adding empty notes
    }

    // Create a new note object
    const newNote = {
      id: editingId || Date.now(),                           // Use existing ID if editing, else generate new one
      title: currentTitle.trim(),                            // Remove whitespace from title
      content: currentContent.trim(),                        // Remove whitespace from content
      date: new Date().toLocaleString()                      // Saves Current date and time as readable string
    };

    if (editingId) {
      // Update existing note
      setNotes(notes.map(note => 
        note.id === editingId ? newNote : note
      ));
      setEditingId(null);                                    // Exit edit mode
    } else {
      // Add new note at the beginning of the list
      setNotes([newNote, ...notes]);
    }

    // Clear the form
    setCurrentTitle('');                                    // Clear title input
    setCurrentContent('');                                  // Clear content input
  };

  // 5. Function to load a note into the form for editing
  const startEditing = (id) => {
    const noteToEdit = notes.find(note => note.id === id);   // Find the note by ID
    if (noteToEdit) {
      setCurrentTitle(noteToEdit.title);
      setCurrentContent(noteToEdit.content);
      setEditingId(id);                                      // Enter edit mode
    }
  };

  // 6. Function to delete a note
  const deleteNote = (id) => {
    if (window.confirm('Delete this note?')) {               // Ask user for confirmation
      setNotes(notes.filter(note => note.id !== id));        // Remove note with matching ID
    }
  };

  // 7. Cancel editing and clear form
  const cancelEdit = () => {
    setCurrentTitle('');
    setCurrentContent('');
    setEditingId(null);
  };

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>📝 Notes Saver</h1>
      <p>A simple note-taking app with localStorage persistence</p>

      {/* Form to add or edit notes */}
      <form onSubmit={addOrUpdateNote}>
        <input
          type="text"
          placeholder="Note Title"
          value={currentTitle}
          onChange={(e) => setCurrentTitle(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <textarea
          placeholder="Write your note here..."
          value={currentContent}
          onChange={(e) => setCurrentContent(e.target.value)}
          rows={6}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <div>
          <button 
            type="submit"
            style={{ padding: '10px 20px', fontSize: '16px', marginRight: '10px' }}
          >
            {editingId ? 'Update Note' : 'Save Note'}
          </button>
          
          {editingId && (
            <button 
              type="button" 
              onClick={cancelEdit}
              style={{ padding: '10px 20px', fontSize: '16px' }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <hr style={{ margin: '30px 0' }} />

      {/* List of all notes */}
      <h2>My Notes ({notes.length})</h2>
      
      {notes.length === 0 ? (
        <p style={{ color: '#666', fontStyle: 'italic' }}>No notes yet. Create your first note above!</p>
      ) : (
        notes.map((note) => (
          <div 
            key={note.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: '#f9f9f9'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0' }}>{note.title}</h3>
            <p style={{ margin: '0 0 10px 0', whiteSpace: 'pre-wrap' }}>
              {note.content.length > 150 
                ? note.content.substring(0, 150) + '...' 
                : note.content}
            </p>
            <small style={{ color: '#666' }}>Created: {note.date}</small>
            
            <div style={{ marginTop: '10px' }}>
              <button 
                onClick={() => startEditing(note.id)}
                style={{ marginRight: '10px', padding: '5px 12px' }}
              >
                Edit
              </button>
              <button 
                onClick={() => deleteNote(note.id)}
                style={{ padding: '5px 12px', backgroundColor: '#ff4d4d', color: 'white', border: 'none' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default NotesApp;