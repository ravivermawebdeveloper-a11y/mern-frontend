import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await axios.get("https://mern-notes-backend-qe4e.onrender.com/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await axios.post("https://mern-notes-backend-qe4e.onrender.com/notes", { text });
    setText("");
    fetchNotes();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>MERN Notes App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write note"
      />

      <button onClick={addNote}>Add</button>

      {notes.map((note) => (
        <p key={note._id}>{note.text}</p>
      ))}
    </div>
  );
}

export default App;