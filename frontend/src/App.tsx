
import { useState } from "react";
import { uploadDocument } from "./api";
import "./App.css";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file) {
      setStatus("Please select a document first.");
      return;
    }

    setLoading(true);
    setStatus("Uploading document...");

    try {
      const result = await uploadDocument(file);

      setStatus(
        `${result.filename} uploaded successfully!`
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setFile(null);
      setStatus("Please select a PDF, PNG or JPG file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setStatus("File must be below 10 MB.");
      return;
    }

    setFile(selectedFile);
    setStatus("");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">ClearIt.</h2>

        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#">My Documents</a>
          <a href="#">Privacy Shield</a>
        </nav>

        <p className="sidebar-footer">
          Understand. Act. Protect.
        </p>
      </aside>

      <main className="main">
        <header>
          <span>Document Intelligence Platform</span>
          <span className="user">My Workspace</span>
        </header>

        <section className="hero">
          <h1>
            Understand your documents.
            <br />
            <span>Know what to do next.</span>
          </h1>

          <p>
            Upload a document and let ClearIt simplify
            the information, deadlines and actions.
          </p>
        </section>

        <section className="upload-card">
          <div className="upload-icon">↑</div>

          <h2>Upload your document</h2>

          <p>
            Select a document to get started with ClearIt.
          </p>

          <label className="file-button">
            Choose Document
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileChange}
            />
          </label>

          <div className="file-info">
            {file
              ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)`
              : "PDF, PNG or JPG · Maximum 10 MB"}
          </div>

          <button
            className="upload-button"
            onClick={handleUpload}
            disabled={!file || loading}
          >
            {loading ? "Uploading..." : "Upload Document →"}
          </button>

          {status && (
            <p className="status">{status}</p>
          )}
        </section>

        <section className="features">
          <div>
            <h3>Understand</h3>
            <p>Simple explanations of complex documents.</p>
          </div>

          <div>
            <h3>Take Action</h3>
            <p>Discover requirements, tasks and deadlines.</p>
          </div>

          <div>
            <h3>Stay Protected</h3>
            <p>Privacy-focused document handling.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

