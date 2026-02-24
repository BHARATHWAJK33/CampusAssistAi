import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function UploadNote() {
  const [courseCode, setCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ REGEX
  const courseCodeRegex = /^[A-Z]{4}[0-9]{3}[A-Z]$/;
  const courseNameRegex = /^[A-Za-z ]{3,50}$/;

  const handleFileSelect = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setFile(e.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    setMessage("");

    if (!courseCode || !courseName || !file) {
      return setMessage("❌ All fields are required");
    }

    // ✅ COURSE CODE VALIDATION
    if (!courseCodeRegex.test(courseCode)) {
      return setMessage(
        "❌ Course code must be like UCSC101L (4 letters + 3 numbers + 1 letter)"
      );
    }

    // ✅ COURSE NAME VALIDATION
    if (!courseNameRegex.test(courseName)) {
      return setMessage(
        "❌ Course name should contain only letters (min 3 characters)"
      );
    }

    const formData = new FormData();
    formData.append("courseCode", courseCode);
    formData.append("courseName", courseName);
    formData.append("file", file);

    try {
      setLoading(true);
      setProgress(0);

      await api.post("/notes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          const percent = Math.round(
            (e.loaded * 100) / e.total
          );
          setProgress(percent);
        },
      });

      setMessage("✅ Note uploaded successfully");
      setCourseCode("");
      setCourseName("");
      setFile(null);
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
        <h2>Upload Notes</h2>

        {/* ✅ COURSE CODE INPUT */}
        <input
          placeholder="Course Code (Example: UCSC101L)"
          value={courseCode}
          maxLength={8}
          onChange={(e) =>
            setCourseCode(e.target.value.toUpperCase())
          }
        />
        <br /><br />

        {/* ✅ COURSE NAME INPUT */}
        <input
          placeholder="Course Name"
          value={courseName}
          onChange={(e) =>
            setCourseName(e.target.value)
          }
        />
        <br /><br />

        {/* Drag & Drop Area */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          style={{
            border: "2px dashed #999",
            padding: "30px",
            textAlign: "center",
            cursor: "pointer",
            marginBottom: "20px",
          }}
          onClick={() => document.getElementById("fileInput").click()}
        >
          {file ? (
            <strong>{file.name}</strong>
          ) : (
            "Drag & drop PDF here or click to select"
          )}
        </div>

        <input
          type="file"
          id="fileInput"
          hidden
          accept="application/pdf"
          onChange={handleFileSelect}
        />

        {/* Progress Bar */}
        {loading && (
          <div style={{ marginBottom: "10px" }}>
            <div
              style={{
                height: "10px",
                width: `${progress}%`,
                background: "green",
                transition: "width 0.3s",
              }}
            />
          </div>
        )}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>

        <p>{message}</p>
      </div>
    </>
  );
}

export default UploadNote;
