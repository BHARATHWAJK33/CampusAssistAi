import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ SIMPLE DOWNLOAD (CLEAN VERSION)
  const downloadNote = async (note) => {
    try {
      const response = await fetch(note.pdfUrl);

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = note.pdfName || "note.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);

    } catch (err) {
      console.error(err);
      alert("Failed to download PDF");
    }
  };


  // FETCH NOTES
  const fetchNotes = async (searchValue) => {
    setLoading(true);
    const res = await api.get(
      `/notes?q=${encodeURIComponent(searchValue)}`
    );
    setNotes(res.data);
    setLoading(false);
  };

  // INITIAL LOAD
  useEffect(() => {
    fetchNotes("");
  }, []);

  // LIVE SEARCH
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchNotes(query);
    }, 300);

    return () => clearTimeout(delay);
  }, [query]);

  return (
    <>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h2>Notes</h2>

        <input
          type="text"
          placeholder="Search by course code or name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <br />
        <br />

        {loading && <p>Searching...</p>}

        {!loading && notes.length === 0 && (
          <p style={{ color: "red" }}>No match found</p>
        )}

        {notes.length > 0 && (
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Uploaded By</th>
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
                    {note.uploadedBy?.name}
                    <br />
                    <small>{note.uploadedBy?.email}</small>
                  </td>
                  <td>
                    {new Date(note.updatedAt).toLocaleString()}
                  </td>
                  <td>
                    <button onClick={() => downloadNote(note)}>
                      Download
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

export default Notes;
