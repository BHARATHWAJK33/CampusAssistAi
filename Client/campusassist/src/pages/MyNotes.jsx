import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function MyNotes() {
  const [notes, setNotes] = useState([]);

  // ✅ FETCH NOTES FUNCTION
  const fetchNotes = async () => {
    const res = await api.get("/notes/my");
    setNotes(res.data);
  };

  // INITIAL LOAD
  useEffect(() => {
    fetchNotes();
  }, []);

  // ✅ DELETE NOTE
  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      fetchNotes(); // 🔥 refresh list
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h2>My Notes</h2>

        {notes.length === 0 ? (
          <p>No notes uploaded yet</p>
        ) : (
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Updated On</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {notes.map((note, index) => (
                <tr key={note._id}>
                  <td>{index + 1}</td>
                  <td>{note.courseCode}</td>
                  <td>{note.courseName}</td>
                  <td>
                    {new Date(note.updatedAt).toLocaleString()}
                  </td>
                  <td>
                    <button
                      onClick={() => deleteNote(note._id)}
                      style={{ color: "red" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default MyNotes;
