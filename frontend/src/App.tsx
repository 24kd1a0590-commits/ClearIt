
import { useState } from "react";
import { uploadDocument } from "./api";
import "./App.css";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<any>(null);

  async function handleUpload() {
    if (!file) {
      setMessage("Please select a PDF first.");
      return;
    }

    setLoading(true);
    setMessage("Uploading your document...");
    setResult(null);

    try {
      const data = await uploadDocument(file);

      setResult(data);
      setMessage("Document uploaded successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>ClearIt</h1>
        <p>Understand documents. Take action.</p>
      </header>

      <main className="upload-card">
        <h2>Upload Your Document</h2>

        <p>Select a PDF to get started.</p>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(event) => {
            const selectedFile =
              event.target.files?.[0] ?? null;

            setFile(selectedFile);
            setMessage("");
            setResult(null);
          }}
        />

        {file && (
          <p className="filename">
            Selected: {file.name}
          </p>
        )}

        <button
          onClick={handleUpload}
          disabled={!file || loading}
        >
          {loading ? "Uploading..." : "Upload Document"}
        </button>

        {message && (
          <p className="message">{message}</p>
        )}

        {result && (
          <div className="result">
            <h3>Backend Response</h3>
            <p>Filename: {result.filename}</p>
            <p>Content type: {result.content_type}</p>
            <p>Size: {result.size} bytes</p>
            <p>Status: {result.status}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

